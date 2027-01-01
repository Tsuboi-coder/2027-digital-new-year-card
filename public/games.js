(() => {
  const dialog = $('#games');
  const action = $('#action');
  const choices = $('#choices');
  const title = $('#game-title');
  const games = { hane, tako, koma };
  let game, selected, frame, last, held = false;

  function place(id, x, y, angle = 0, scale = 1) {
    $(id).setAttribute('transform', `translate(${x} ${y}) rotate(${angle}) scale(${scale})`);
  }
  function status(score, hint) {
    $('#score').textContent = score;
    $('#hint').textContent = hint;
  }
  function stop() {
    cancelAnimationFrame(frame);
    game = null;
    held = false;
  }
  function finish(score, hint) {
    stop();
    status(score, hint);
    action.textContent = 'もう一度';
  }
  function tick(now) {
    const dt = Math.min((now - last) / 1000, .05);
    last = now;
    game.update(dt);
    if (game) frame = requestAnimationFrame(tick);
  }
  function start() {
    game = games[selected.dataset.game]();
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }
  function menu() {
    stop();
    title.textContent = 'お正月遊び';
    choices.hidden = false;
    action.hidden = $('#menu').hidden = true;
    $('#field').setAttribute('visibility', 'hidden');
    if (dialog.open) selected.focus();
  }
  $('.sun').onclick = () => {
    menu();
    dialog.showModal();
    schedule();
  };
  $('#leave').onclick = () => dialog.close();
  dialog.onclose = () => {
    stop();
    schedule();
  };
  $('#menu').onclick = menu;
  choices.onclick = e => {
    const choice = e.target.closest('button');
    if (!choice) return;
    selected = choice;
    title.textContent = selected.textContent;
    choices.hidden = true;
    action.hidden = $('#menu').hidden = false;
    $('#field').setAttribute('visibility', 'visible');
    for (const id of Object.keys(games)) {
      $('#' + id).style.display = id === selected.dataset.game ? '' : 'none';
    }
    games[selected.dataset.game]().update(0);
    action.textContent = 'はじめる';
    action.focus();
  };

  // 長押しは凧の上昇に使い、ほかの遊びでは一度だけ打つ。
  function press() {
    if (!game) start();
    else game.hit();
  }
  action.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0) return;
    action.setPointerCapture(e.pointerId);
    held = true;
    press();
  };
  action.onlostpointercapture = action.onpointercancel = () => { held = false; };
  action.onkeydown = e => {
    if (![' ', 'Enter'].includes(e.key)) return;
    e.preventDefault();
    if (!e.repeat) {
      held = true;
      press();
    }
  };
  action.onkeyup = action.onblur = () => { held = false; };
  action.onclick = e => { if (e.detail === 0) press(); };

  function hane() {
    let count = 0, y = 194, velocity = 0, x = 126, dx = 60, swing = 0;
    const hint = '黒い玉が点線の中に来たら打とう';
    status('0 回', hint);
    action.textContent = '打つ';
    return {
      hit() {
        if (swing > 0) return;
        swing = .22;
        if (velocity <= 0 || y < 316 || y > 388) return;
        count++;
        velocity = -515 - Math.min(count, 12) * 9;
        dx = x > 180 ? -108 : 108;
        status(count + ' 回', hint);
      },
      update(dt) {
        swing = Math.max(0, swing - dt);
        velocity += (780 + Math.min(count, 12) * 32) * dt;
        y += velocity * dt;
        x += dx * dt;
        if (x < 55 || x > 305) dx = -dx;
        place('#bird', x, y, dx / 5);
        const lift = Math.sin(Math.PI * swing / .22);
        place('#bat', x - 12, 408 - 42 * lift, 35 + 40 * lift, 1.45);
        if (y > 421) finish(count + ' 回', count ? 'お見事！ 記録を伸ばしてみよう' : '点線の中でタイミングを合わせよう');
      }
    };
  }

  function tako() {
    const heights = [265, 202, 320, 235, 345, 195, 290];
    let y = 265, speed = 0, x = 330, round = 0, caught = 0, time = 0;
    const hint = '長押しで上昇、離すと下降。星を集めよう';
    status('星 0 / 7', hint);
    action.textContent = '長押しで揚げる';
    return {
      hit() { speed = -78; },
      update(dt) {
        time += dt;
        speed += ((held ? -175 : 116) + 32 * Math.sin(time * 3) - speed) * dt * 6;
        y = Math.max(170, Math.min(388, y + speed * dt));
        x -= dt * (120 + round * 6);
        const target = heights[round];
        place('#flying', 95, y, 10 + speed / 12);
        $('#rope').setAttribute('d', `M95 ${y} Q132 449 305 500`);
        place('#star', x, target, time * 50);
        const hit = Math.abs(x - 95) < 34 && Math.abs(y - target) < 42;
        if (hit || x < 22) {
          if (hit) caught++;
          status('星 ' + caught + ' / 7', hint);
          x = 336;
          if (++round === heights.length) finish('星 ' + caught + ' / 7', caught === 7 ? '大吉！ 全部の星を集めたよ' : '今年も高く舞い上がろう！');
        }
      }
    };
  }

  function koma() {
    let angle = 180, count = 0, hit = false, spin = 0;
    const hint = '黒い玉が赤い帯に重なったら回そう';
    status('0 回', hint);
    action.textContent = '回す';
    return {
      hit() {
        if (hit) return;
        if (Math.abs(angle - 360) > 40) return finish(count + ' 回', '赤い帯をねらおう');
        hit = true;
        status(++count + ' 回', 'その調子！ 次の一周でもう一度');
      },
      update(dt) {
        angle += dt * Math.min(340, 155 + 13 * count);
        if (angle > 400) {
          if (!hit) return finish(count + ' 回', 'こまが止まったよ');
          angle -= 360;
          hit = false;
        }
        spin += dt * (7 + Math.min(count, 10));
        const tilt = 0.19 * Math.sin(spin);
        place('#spinning', 180 + 61 * Math.sin(tilt), 335 - 61 * Math.cos(tilt), tilt * 180 / Math.PI, 1.85);
        $('#marker').setAttribute('transform', 'rotate(' + angle + ' 180 274)');
      }
    };
  }
})();
