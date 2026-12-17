document.addEventListener('DOMContentLoaded', function () {
  var burger = document.querySelector('.burger');
  var headerInner = document.querySelector('.header-inner');

  if (!burger || !headerInner) return;

  burger.addEventListener('click', function () {
    headerInner.classList.toggle('nav-open');
  });
});

// Подсказки включаются только при переходе из путеводителя.
document.addEventListener('DOMContentLoaded', function () {
  var params = new URLSearchParams(location.search);
  if (params.get('testguide') !== '1') return;
  var path = location.pathname.split('/').pop() || 'index.html';
  var main = document.querySelector('main');
  var groupCards = document.querySelector('.cards-grid');
  if (!main) return;
  function carry(a) { var u = new URL(a.getAttribute('href'), location.href); u.searchParams.set('testguide','1'); a.href = u.href; }
  function mark(a, label) { if(!a) return; var tag=document.createElement('span'); tag.className='tg-arrow'; tag.textContent=label; a.parentNode.insertBefore(tag,a); a.classList.add('tg-focus'); }
  var step, msg, target;
  if (path==='index.html' && groupCards) {
    step=1; msg='Выберите свою специальность в списке ниже и нажмите «Открыть курс».'; groupCards.id='tg-groups';
    groupCards.querySelectorAll('.course-card a').forEach(function(a){carry(a);mark(a,'Сюда');}); target=groupCards;
  } else if (path.indexOf('course-')===0) {
    step=2; msg='Найдите нужный предмет. Нажмите на его название в разделе «Темы дисциплины».';
    main.querySelectorAll('.course-list a').forEach(function(a){carry(a);mark(a,'Предмет');}); target=main.querySelector('.course-list');
  } else if (path.indexOf('lesson-')===0) {
    step=3; msg='Найдите блок «Тесты». Если тест открыт, нажмите «Открыть». Затем в Google Forms ответьте на вопросы и нажмите «Отправить».';
    var list=main.querySelector('.test-list');
    if(list){list.classList.add('tg-focus');target=list; list.querySelectorAll('li').forEach(function(li){var a=li.querySelector('a'), b=li.querySelector('.badge');var label=(b?b.textContent:'').trim().toLowerCase();var text=(a?a.textContent:'').trim().toLowerCase();var href=a?a.getAttribute('href'):'';if(a && /^https?:\/\//i.test(href) && !label.includes('закрыт') && text==='открыть' && (label.includes('открыт')||label.includes('откырт'))){mark(a,'Нажмите сюда');}});
      var note=document.createElement('p');note.className='tg-note';note.textContent='Шаг 4. После заполнения Google Forms нажмите «Отправить» и проверьте подтверждение. Если тест закрыт, ссылка отсутствует или статус непонятен — уточните у преподавателя.';list.insertAdjacentElement('afterend',note);
    }else{msg='На этой странице нет блока тестов. Вернитесь к списку предметов или обратитесь к преподавателю.';}
    main.querySelectorAll('.breadcrumbs a[href^="course-"]').forEach(carry);
  }else{return;}
  var banner=document.createElement('section');banner.className='tg-banner';banner.setAttribute('aria-label','Путеводитель по тестам');
  var h=document.createElement('h2');h.textContent='Путеводитель по тестам · Шаг '+step+' из 4';banner.appendChild(h);
  var p=document.createElement('p');p.textContent=msg;banner.appendChild(p);
  if(target){var jump=document.createElement('a');target.id=target.id||'tg-target';jump.href='#'+target.id;jump.textContent='↓ Перейти к нужному блоку';banner.appendChild(jump);}
  var back=document.createElement('a');back.href='test-guide.html';back.textContent='К путеводителю';banner.appendChild(back);
  var off=document.createElement('a');off.href=path;off.textContent='Выключить подсказки';banner.appendChild(off);
  var container=main.querySelector('.container')||main;container.insertBefore(banner,container.firstChild);
  if(location.hash==='#tg-groups' && groupCards){groupCards.scrollIntoView();}
});
