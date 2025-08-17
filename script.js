const cursor = document.getElementById('cursor');
const area = document.querySelector('.last-page');
const photoBlock = document.querySelectorAll('.rect');
window.addEventListener('mousemove', (e) => {
    gsap.to(cursor,{
        x : e.clientX,
        y : e.clientY,
        duration :  .3,
        ease : Expo
    })

});
// last page cursor to black
area.addEventListener('mouseenter',(e)=>{

    gsap.to (cursor,{
        "background-color": "#000",
    })
});

area.addEventListener('mouseleave',(e)=>{
    gsap.to(cursor,{
        scale : 1,
        "background-color": "#fff",
    })
});

// picture blocks
photoBlock.forEach(photo =>{
    photo.addEventListener('mouseenter',(e)=>{
        gsap.to(cursor,{
            "background-color" : "#fff",
            scale : 8,
        });

        gsap.to("#cursor h3",{
            'color' : 'black'
        });
    });

    photoBlock.forEach(photo =>{
        photo.addEventListener('mouseleave',(e)=>{
            gsap.to(cursor,{
                scale : 1,
                "background-color": "#000",
            });

            gsap.to("#cursor h3",{
                'color' : 'transparent'
            });
        });
    });
});


document.querySelectorAll(".blocks").forEach(function (elem) {
    var rotate = 0;
    var diffrot = 0;
  
    elem.addEventListener("mouseleave", function (dets) {
      gsap.to(elem.querySelector("img"), {
        opacity: 0,
        ease: Power3,
        duration: 0.5,
      });

      gsap.to(cursor,{
        scale : 1,
        "background-color": "#fff",
    });

    gsap.to("#cursor h3",{
        'color' : 'transparent'
    });

    });

    
  
    elem.addEventListener("mousemove", function (dets) {
      var diff = dets.clientY - elem.getBoundingClientRect().top;
      diffrot = dets.clientX - rotate;
      rotate = dets.clientX;
      gsap.to(elem.querySelector("img"), {
        opacity: 1,
        ease: Power3,
        top: diff,
        left: dets.clientX,
        rotate: gsap.utils.clamp(-20, 20, diffrot * 0.5),
      });
      gsap.to(cursor,{
        "background-color" : "#fff",
        scale : 6,
    });

    gsap.to("#cursor h3",{
        'color' : 'black'
    });


    });
  });
function firstPageAnim ()
{
    var time = gsap.timeline();
    time.from(".navigation-bar",{
        y: '-30',
        opacity : 0,
        duration : 1.5,
        delay:-.4,
        ease: Expo.ease,
    })

    time.to(".animeelem",{
        y : 0,
        ease: Expo.easeInOut,
        duration: 2,
        stagger : .2,
        delay: -1
    })
    .from(".first-page-end",{
        y:-20,
        opacity:0,
        duration:1.5,
        delay:-1,
        ease:Expo.ease,
    })
}






const lenis = new Lenis({
    duration: 1.2,  // How long the scroll takes
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Easing function
    direction: 'vertical', // vertical, horizontal
    gestureDirection: 'vertical', // vertical, horizontal, both
    smooth: true, // Whether to use smooth scrolling
    Lerp: 0.1,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);
firstPageAnim();