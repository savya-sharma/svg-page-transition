'use client'

// new things that i have get to know 

import { TransitionRouter } from 'next-transition-router'
import React, { useEffect, useRef } from 'react'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import gsap from 'gsap'

gsap.registerPlugin(DrawSVGPlugin)


const TransitionWrapper = ({ children }) => {


    const transitionOverlayRef = useRef(null);
    const svgPathRef = useRef(null);


    // useEffect with the initial state of our SVG path
    useEffect(() => {
        if (svgPathRef.current) {
            // I'm setting draw SVG to zero percent
            gsap.set(svgPathRef.current, {
                drawSVG: '0%',
                strokeWidth: 2 //so the line looks visible when it animates
            })
        }
    }, [])


    return (
        // TransitionRouter which come from next transition router.
        // after that i am wrapping the children with transition router and passing a prop called auto.
        <TransitionRouter
            auto
            // which will run when we leave the current page.
            leave={(next) => {
                // timeline to calling next  when the animation is completed.
                const tl = gsap.timeline({ onComplete: next });

                // so the router can move to the next page
                tl.to(transitionOverlayRef.current, {
                    // fading the overlay by 
                    opacity: 1,
                    duration: .5,
                    ease: "power2.inOut"
                })
                    // at the same time i animating the SVG path using DrawSVG.
                    .to(svgPathRef.current, {
                        drawSVG: '100%',
                        strokeWidth: 300,
                        duration: 1.5,
                        ease: "power2.inOut"
                    }, 0)

                // returning the tl.kill if the component unmounts.
                return () => tl.kill();
            }}

            // next i have the enter funciton which learns when the new page loads

            enter={(next) => {
                // calling next when the animation completed.
                const tl = gsap.timeline({ onComplete: next });

                // first i animate the SVG so the lines finishes the drawing  and it's skock
                tl.to(svgPathRef.current, {
                    drawSVG: '100% 100%',
                    strokeWidth: 2,
                    duration: 1.5,
                    ease: "power2.inOut",
                })
                    // after that i fade up the opacity to 0.

                    .to(transitionOverlayRef.current, {
                        opacity: 0, duration: .5, ease: "power2.inOut"
                    }, 1)

                    // finally reset the SVG. to it's initial state
                    .set(svgPathRef.current, {
                        drawSVG: '0%',
                        strokeWidth: 2,
                    })

                // to cleanup the timeline and any prevent anknownd animation issues.
                return () => tl.kill()
            }}
        >
            <div ref={transitionOverlayRef} className='fixed inset-0 pointer-events-none z-999 flex items-center justify-center opacity-0'>
                <svg
                    width="100%"
                    height="100%"
                    viewBox="0 0 1316 664"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full scale-130 h-full"
                    preserveAspectRatio="xMidYMid slice"
                >
                    <path
                        ref={svgPathRef}
                        d="M13.4746 291.27C13.4746 291.27 100.646 -18.6724 255.617 16.8418C410.588 52.356 61.0296 431.197 233.017 546.326C431.659 679.299 444.494 21.0125 652.73 100.784C860.967 180.556 468.663 430.709 617.216 546.326C765.769 661.944 819.097 48.2722 988.501 120.156C1174.21 198.957 809.424 543.841 988.501 636.726C1189.37 740.915 1301.67 149.213 1301.67 149.213"
                        stroke="#8898B1"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>
            {children}
        </TransitionRouter>
    )
}

export default TransitionWrapper