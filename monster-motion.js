/* Actual redrawn pose frames. Body art is never stretched, rotated or mesh-warped. */
(function (root) {
  'use strict';
  var sheets = {}, sheetOrder = [], SHEET_LIMIT = 4;
  // Grak connects on the second pose. The third shows the axe follow-through.
  var refinedGroups = {"gear-05":true,"gear-06":true,"gear-07":true,"gear-08":true,"gear-09":true,"gear-10":true};
  var earlyContact = {'GEAR-05-06':true};

  // Each sheet has eight poses per monster and six monsters per region.
  var SHEET_LAYOUT = {"agi-01":["agi-01-01","agi-01-02","agi-01-03","agi-01-04","agi-01-05","agi-01-06"],"agi-02":["agi-02-01","agi-02-02","agi-02-03","agi-02-04","agi-02-05","agi-02-06"],"agi-03":["agi-03-01","agi-03-02","agi-03-03","agi-03-04","agi-03-05","agi-03-06"],"agi-04":["agi-04-01","agi-04-02","agi-04-03","agi-04-04","agi-04-05","agi-04-06"],"agi-05":["agi-05-01","agi-05-02","agi-05-03","agi-05-04","agi-05-05","agi-05-06"],"agi-06":["agi-06-01","agi-06-02","agi-06-03","agi-06-04","agi-06-05","agi-06-06"],"agi-07":["agi-07-01","agi-07-02","agi-07-03","agi-07-04","agi-07-05","agi-07-06"],"agi-08":["agi-08-01","agi-08-02","agi-08-03","agi-08-04","agi-08-05","agi-08-06"],"agi-09":["agi-09-01","agi-09-02","agi-09-03","agi-09-04","agi-09-05","agi-09-06"],"agi-10":["agi-10-01","agi-10-02","agi-10-03","agi-10-04","agi-10-05","agi-10-06"],"gear-01":["gear-01-01","gear-01-02","gear-01-03","gear-01-04","gear-01-05","gear-01-06"],"gear-02":["gear-02-01","gear-02-02","gear-02-03","gear-02-04","gear-02-05","gear-02-06"],"gear-03":["gear-03-01","gear-03-02","gear-03-03","gear-03-04","gear-03-05","gear-03-06"],"gear-04":["gear-04-01","gear-04-02","gear-04-03","gear-04-04","gear-04-05","gear-04-06"],"gear-05":["gear-05-01","gear-05-02","gear-05-03","gear-05-04","gear-05-05","gear-05-06"],"gear-06":["gear-06-01","gear-06-02","gear-06-03","gear-06-04","gear-06-05","gear-06-06"],"gear-07":["gear-07-01","gear-07-02","gear-07-03","gear-07-04","gear-07-05","gear-07-06"],"gear-08":["gear-08-01","gear-08-02","gear-08-03","gear-08-04","gear-08-05","gear-08-06"],"gear-09":["gear-09-01","gear-09-02","gear-09-03","gear-09-04","gear-09-05","gear-09-06"],"gear-10":["gear-10-01","gear-10-02","gear-10-03","gear-10-04","gear-10-05","gear-10-06"],"int-01":["int-01-01","int-01-02","int-01-03","int-01-04","int-01-05","int-01-06"],"int-02":["int-02-01","int-02-02","int-02-03","int-02-04","int-02-05","int-02-06"],"int-03":["int-03-01","int-03-02","int-03-03","int-03-04","int-03-05","int-03-06"],"int-04":["int-04-01","int-04-02","int-04-03","int-04-04","int-04-05","int-04-06"],"int-05":["int-05-01","int-05-02","int-05-03","int-05-04","int-05-05","int-05-06"],"int-06":["int-06-01","int-06-02","int-06-03","int-06-04","int-06-05","int-06-06"],"int-07":["int-07-01","int-07-02","int-07-03","int-07-04","int-07-05","int-07-06"],"int-08":["int-08-01","int-08-02","int-08-03","int-08-04","int-08-05","int-08-06"],"int-09":["int-09-01","int-09-02","int-09-03","int-09-04","int-09-05","int-09-06"],"int-10":["int-10-01","int-10-02","int-10-03","int-10-04","int-10-05","int-10-06"],"str-01":["str-01-01","str-01-02","str-01-03","str-01-04","str-01-05","str-01-06"],"str-02":["str-02-01","str-02-02","str-02-03","str-02-04","str-02-05","str-02-06"],"str-03":["str-03-01","str-03-02","str-03-03","str-03-04","str-03-05","str-03-06"],"str-04":["str-04-01","str-04-02","str-04-03","str-04-04","str-04-05","str-04-06"],"str-05":["str-05-01","str-05-02","str-05-03","str-05-04","str-05-05","str-05-06"],"str-06":["str-06-01","str-06-02","str-06-03","str-06-04","str-06-05","str-06-06"],"str-07":["str-07-01","str-07-02","str-07-03","str-07-04","str-07-05","str-07-06"],"str-08":["str-08-01","str-08-02","str-08-03","str-08-04","str-08-05","str-08-06"],"str-09":["str-09-01","str-09-02","str-09-03","str-09-04","str-09-05","str-09-06"],"str-10":["str-10-01","str-10-02","str-10-03","str-10-04","str-10-05","str-10-06"],"vit-01":["vit-01-01","vit-01-02","vit-01-03","vit-01-04","vit-01-05","vit-01-06"],"vit-02":["vit-02-01","vit-02-02","vit-02-03","vit-02-04","vit-02-05","vit-02-06"],"vit-03":["vit-03-01","vit-03-02","vit-03-03","vit-03-04","vit-03-05","vit-03-06"],"vit-04":["vit-04-01","vit-04-02","vit-04-03","vit-04-04","vit-04-05","vit-04-06"],"vit-05":["vit-05-01","vit-05-02","vit-05-03","vit-05-04","vit-05-05","vit-05-06"],"vit-06":["vit-06-01","vit-06-02","vit-06-03","vit-06-04","vit-06-05","vit-06-06"],"vit-07":["vit-07-01","vit-07-02","vit-07-03","vit-07-04","vit-07-05","vit-07-06"],"vit-08":["vit-08-01","vit-08-02","vit-08-03","vit-08-04","vit-08-05","vit-08-06"],"vit-09":["vit-09-01","vit-09-02","vit-09-03","vit-09-04","vit-09-05","vit-09-06"],"vit-10":["vit-10-01","vit-10-02","vit-10-03","vit-10-04","vit-10-05","vit-10-06"]};
  var BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  function parsePath(path) {
    var m = /monster-(?:motion|refined)\/(([a-z]+-\d+)-\d+)\/(\d+)\.webp$/.exec(path || '');
    if (!m || !SHEET_LAYOUT[m[2]]) return null;
    return {group:m[2], row:SHEET_LAYOUT[m[2]].indexOf(m[1]), col:parseInt(m[3],10)-1};
  }
  function sheetPath(group) { return (refinedGroups[group] ? 'img/monster-sheets-v58/' : 'img/monster-sheets/') + group + '.webp'; }
  function sheetFor(path) {
    var cell = parsePath(path);
    if (!cell) return null;
    if (sheets[cell.group]) return sheets[cell.group];
    var image = new Image();
    image.decoding = 'async';
    image.src = sheetPath(cell.group);
    sheets[cell.group] = image;
    sheetOrder.push(cell.group);
    if (sheetOrder.length > SHEET_LIMIT) delete sheets[sheetOrder.shift()];
    return image;
  }
  function drawPose(sprite, path) {
    if (sprite.dataset.poseFrame === path) return;
    var cell = parsePath(path);
    if (!cell) return;
    sprite.style.backgroundImage = 'url("' + sheetPath(cell.group) + '")';
    sprite.style.backgroundRepeat = 'no-repeat';
    sprite.style.backgroundSize = '800% 600%';
    sprite.style.backgroundPosition = (100 * cell.col / 7) + '% ' + (100 * cell.row / 5) + '%';
    if (sprite.getAttribute('src') !== BLANK) sprite.src = BLANK;
    sprite.dataset.poseFrame = path;
  }
  function artFor(id) { return (root.MONSTER_ANIMATIONS || {})[id]; }
  function idleSource(id) {
    var art = artFor(id);
    return art ? art.idle : null;
  }
  // 몬스터 초상화: 시트에서 몸통 영역(envelope)만 잘라 배경으로 표시
  function portrait(el, id) {
    var art = artFor(id), cell = art && parsePath(art.idle); if (!cell || !el) return false;
    var env = art.envelope || [0, 0, 384, 384], side = Math.max(env[2] - env[0], env[3] - env[1]) + 8;
    var cx = (env[0] + env[2]) / 2, cy = (env[1] + env[3]) / 2, size = el.clientWidth || 44, k = size / side;
    el.style.backgroundImage = 'url("' + sheetPath(cell.group) + '")';
    el.style.backgroundRepeat = 'no-repeat';
    el.style.backgroundSize = (3072 * k) + 'px ' + (2304 * k) + 'px';
    el.style.backgroundPosition = (-(cell.col * 384 + cx - side / 2) * k) + 'px ' + (-(cell.row * 384 + cy - side / 2) * k) + 'px';
    return true;
  }
  function bounds(sprite) {
    var rect = sprite.getBoundingClientRect();
    var art = artFor(sprite.dataset.poseMonster);
    if (!art) return rect;
    var unit = rect.height / art.cellSize;
    var width = art.bodyWidth * unit, height = art.bodyHeight * unit;
    var left = rect.left + art.centerX * unit - width / 2;
    var top = rect.top + art.footY * unit - height;
    return {left:left,top:top,right:left+width,bottom:top+height,width:width,height:height,
      poseTop:rect.top+art.envelope[1]*unit};
  }
  function frameAt(elapsed, duration, skill, pulses, gap, secondPose) {
    gap = gap || 120;
    var strike = Math.round(duration * .46);
    var contact = secondPose ? 1 : 2;
    var lastStrike = strike + (skill ? pulses - 1 : 0) * gap;
    if (elapsed < strike) return secondPose || elapsed < duration * .20 ? 0 : 1;
    if (elapsed < lastStrike) {
      return (elapsed - strike) % gap < gap * .7 ? contact : contact - 1;
    }
    if (secondPose && elapsed < lastStrike + (duration - lastStrike) * .4) return 1;
    return elapsed < duration * .80 ? 2 : 3;
  }
  function create(valid, heroHeight) {
    var state = null;
    function stop(restore) {
      if (!state) return;
      var previous = state;
      state = null; cancelAnimationFrame(previous.raf);
      if (previous.rush) previous.sprite.style.removeProperty('--rat-offset');
      if (restore !== false && previous.sprite.isConnected && previous.sprite.dataset.poseMonster === previous.id) {
        var art = artFor(previous.id);
        if (art) drawPose(previous.sprite, art.idle);
      }
    }
    function layout(sprite, monster, art) {
      var frame = sprite.parentNode.getBoundingClientRect();
      if (frame.width <= 0 || frame.height <= 0) return;
      var parentStyle = root.getComputedStyle(sprite.parentNode);
      var floor = parseFloat(parentStyle.paddingBottom) || 14;
      var unit = heroHeight ? heroHeight() : 100;
      if (!isFinite(unit) || unit <= 0) unit = 100;
      var envelope = art.envelope;
      var leftExtent = Math.max(1, art.centerX-envelope[0]);
      var rightExtent = Math.max(1, envelope[2]-art.centerX);
      var horizontalCap = (frame.width/2-3) * art.bodyHeight / Math.max(leftExtent,rightExtent);
      var groundY = Math.max(art.footY,envelope[3]);
      var topExtent = Math.max(art.bodyHeight, groundY-envelope[1]);
      var verticalCap = Math.max(28,frame.height-floor-66) * art.bodyHeight / topExtent;
      var bodyHeight = Math.max(12, Math.min(unit*(monster.scale || 1), horizontalCap, verticalCap));
      var pixelSize = bodyHeight / art.bodyHeight;
      sprite.style.width = art.cellSize*pixelSize+'px';
      sprite.style.height = art.cellSize*pixelSize+'px';
      // .flying(날개 달린 일반 몬스터): 화면 중간 높이까지 띄우되 위쪽이 잘리지 않게 제한
      var lift = 0;
      if (sprite.parentNode.classList.contains('flying')) {
        var arena = sprite.closest('.battle-cast');
        var arenaH = arena ? arena.getBoundingClientRect().height : frame.height;
        lift = Math.max(0, Math.min(arenaH*.30*(monster.flyLift == null ? 1 : monster.flyLift), frame.height-floor-46-topExtent*pixelSize));
      }
      sprite.style.bottom = floor+lift-(art.cellSize-groundY)*pixelSize+'px';
      sprite.style.transformOrigin = '50% '+(art.footY/art.cellSize*100)+'%';
    }
    function setMonster(monster) {
      var sprite = document.getElementById('enemySprite');
      if (!sprite || !monster) return;
      var art = artFor(monster.id);
      if (!art) {
        if (sprite.dataset.poseMonster !== monster.id) {
          stop(false); sprite.dataset.poseMonster = ''; sprite.src = monster.art;
          sprite.style.backgroundImage = ''; delete sprite.dataset.poseFrame;
        }
        sprite.alt = monster.name;
        return;
      }
      if (sprite.dataset.poseMonster !== monster.id) {
        stop(false);
        sprite.dataset.poseMonster = monster.id;
        sprite.style.backgroundImage = '';
        delete sprite.dataset.poseFrame;
        drawPose(sprite, art.idle); // 대기 포즈도 지역 시트에서 바로 그림 (개별 파일 불필요)
      }
      sprite.alt = monster.name;
      var sheet = sheetFor(art.idle);
      if (!state && sheet && sheet.complete && sheet.naturalWidth) drawPose(sprite, art.idle);
      layout(sprite,monster,art);
    }
    function play(monster, active, pace, rush) {
      pace = pace || 1;
      var pulses = active ? Math.max(1,Math.min(3,active.pulses || 1)) : 1;
      var duration = (active ? 900+(pulses-1)*120 : 620) / pace;
      var delay = Math.round(duration*.46);
      setMonster(monster);
      if (root.matchMedia('(prefers-reduced-motion: reduce)').matches) { stop(); return 0; }
      var sprite = document.getElementById('enemySprite'), art = artFor(monster.id);
      if (!sprite || !art || !valid(monster.id)) return delay;
      if (state && state.id === monster.id && (state.skill || !active) && performance.now() < state.started + state.duration * .46) {
        return Math.max(0, Math.round(state.started+state.duration*.46-performance.now()));
      }
      var action = active ? art.skill : art.attack;
      if (!sprite.dataset.poseFrame) return delay;
      stop(false);
      sprite.classList.remove('fx-cast');
      var current = {id:monster.id,sprite:sprite,skill:!!active,duration:duration,started:performance.now(),raf:0,rush:rush};
      state = current;
      function draw(now) {
        if (state !== current) return;
        if (!sprite.isConnected || sprite.dataset.poseMonster !== monster.id || !valid(monster.id)) { stop(); return; }
        var elapsed = Math.max(0,now-current.started);
        if (elapsed >= duration) { stop(); return; }
        var index = frameAt(elapsed,duration,!!active,pulses,120/pace,earlyContact[monster.id]);
        drawPose(sprite, action.frames[index]);
        if (rush) {
          var windup = duration * .20, recovery = duration * .62;
          var progress = elapsed <= delay ? (elapsed - windup) / (delay - windup)
            : (duration - elapsed) / (duration - recovery);
          var distance = rush * Math.min(1, Math.max(0, progress));
          sprite.style.setProperty('--rat-offset', (-distance * 100).toFixed(2) + 'cqw');
        }
        current.raf = requestAnimationFrame(draw);
      }
      draw(current.started);
      return delay;
    }
    return {setMonster:setMonster,play:play,stop:stop,prepare:function (monsters) {
      (monsters || []).forEach(function (monster) { if (monster) sheetFor(idleSource(monster.id)); });
    }};
  }
  root.MonsterMotion = {create:create,bounds:bounds,frameAt:frameAt,idleSource:idleSource,portrait:portrait};
})(typeof window === 'undefined' ? globalThis : window);
