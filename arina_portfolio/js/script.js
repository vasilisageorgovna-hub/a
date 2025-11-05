
$(function(){

 
  $('header, section, footer').css('opacity',0).animate({opacity:1},600);


  $('.project-card').on('click keypress', function(e){
    if(e.type === 'click' || e.key === 'Enter'){
      var idx = $(this).data('index') || 0;
      var carousel = new bootstrap.Carousel($('#projectCarousel'), {interval:false, wrap:true});
      $('#projectCarousel .carousel-item').removeClass('active').eq(idx).addClass('active');
      $('#projectModal').modal('show');
    }
  });


  $('#contactForm').on('submit', function(e){
    e.preventDefault();
    var name = $('#cf-name').length ? $('#cf-name').val().trim() : $('#name').val().trim();
    var email = $('#cf-email').length ? $('#cf-email').val().trim() : $('#email').val().trim();
    var message = $('#cf-message').length ? $('#cf-message').val().trim() : $('#message').val().trim();

    if(!name || !email){
      $('#cf-status, #status').html('<div class="text-danger">Please fill name and email.</div>');
      return;
    }

    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!re.test(email)){
      $('#cf-status, #status').html('<div class="text-danger">Enter a valid email.</div>');
      return;
    }

    $('#cf-status, #status').html('<div class="text-success">Спасибо! Message sent (demo).</div>');
    $(this)[0].reset();
  });


  $('.project-card').hover(function(){
    $(this).addClass('shadow-lg');
  }, function(){
    $(this).removeClass('shadow-lg');
  });

});
