function pageAnimation(){
    var tl = gsap.timeline()

    tl.from("nav h1,nav h4, nav button,ceop1, button",{
        y:-30,
        duration:0.7,
        delay:1,
        opacity:0,
        stagger:0.2
    })
    tl.from(".ceop1 h1",{
        x:-300,
        opacity:0,
        duration:0.8
    })
    tl.from(".ceop1 p",{
        x:-100,
        opacity:0,
        duration:0.7
    })
    tl.from(".ceop2 img",{
        opacity:0,
        duration:1,
        x:200
    },"-=0.9")
    tl.from(".sectionbottom img",{
        opacity:0,
        y:30,
        stagger:.18,
        duration:0.7
    })
}

function page2Animation(){
}

//
var tl2 = gsap.timeline({
    scrollTrigger:{
        trigger:".section2",
        scroller:"body",
        start:"bottom 40%",
        end:"bottom -40%",
        scrub:2
    }
})
tl2.from(".services",{
    y: 30,
    opacity:0,
    duration:1
})
//
 tl2.from(".elem.line1.left",{
    x:-300,
    opacity:0,
    duration:1
},"Anim1")
//
tl2.from(".elem.line1.right",{
    x:300,
    opacity:0,
    duration:1
},"Anim1")
//
 tl2.from(".elem.line.left",{
    x:-300,
    opacity:0,
    duration:1
},"Anim2")
//
tl2.from(".elem.line2.right",{
    x:300,
    opacity:0,
    duration:1
},"Anim2")






 pageAnimation()

page2Animation()

   

