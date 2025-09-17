const navdialog = document.getElementById('nav-dialog')


function handlemenu() 
{
    navdialog.classList.toggle('hidden');
} 

// function setupIntersectionObserver(element, isLTR, speed)
// {
//     const intersectionCallback = (entries) => 
//         {
// const isIntersecting = entries[0].isIntersecting;
// if(isIntersecting)
//     {
//         document.addEventListener('scroll', scrollHandler);
//     }else
//         {
//             document.removeEventListener('scroll', scrollHandler); 
//         } 
    
//         }
//         const setupIntersectionObserver = new IntersectionObserver(intersectionCallback)
// IntersectionObserver.observe(element);
// function scrollHandler()
// {
//     const translateX = (window.innerHeight - element.getBoundingClientRect().top) * speed;
//     element.style.transform = 'translateX(${translateX}px)';
// }
// }
// const line1 = document.getElementById('line1')
// const line2 = document.getElementById('line2')
// const line3 = document.getElementById('line3')

// setupIntersectionObserver(line1, true, 0.15);
// setupIntersectionObserver(line2, false, 0.15);
// setupIntersectionObserver(line3, true, 0.15);
