// Demo form: sends nothing, only shows a confirmation message.
document.querySelectorAll('[data-demo-skjema]').forEach(function (f) {
  f.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var takk = f.parentNode.querySelector('.takk');
    f.hidden = true;
    if (takk) { takk.hidden = false; takk.focus(); }
  });
});
