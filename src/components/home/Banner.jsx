import { Carousel } from 'antd';
import cover1 from '../../img/cover.png';
import cover2 from '../../img/cover(1).png';
import cover3 from '../../img/cover(2).png';


export default function Banner() {
  return (
    <section className="container text-center">
        <h1 className="tracking-tight text-[96px] w-lg mx-auto">Your Daily <span className="text-[#CD4631] text-[96px]">Podcast</span></h1>
        <p className="w-78 mx-auto">We cover all kinds of categories and a weekly special guest.</p>
    
        <div>
          <Carousel arrows infinite={true} autoplay autoplaySpeed={3000}>
            <div className='grid! grid-cols-3! gap-4!'>
              <img src={cover1} alt="cover" />
              <img src={cover2} alt="cover" />
              <img className='w-full' src={cover3} alt="cover" />
            </div>
            <div className='grid! grid-cols-3! gap-4!'>
              <img src={cover1} alt="cover" />
              <img src={cover2} alt="cover" />
              <img className='w-full' src={cover3} alt="cover" />
            </div>
            <div className='grid! grid-cols-3! gap-4!'>
              <img src={cover1} alt="cover" />
              <img src={cover2} alt="cover" />
              <img className='w-full' src={cover3} alt="cover" />
            </div>
          </Carousel>
        </div>
    </section>
  )
}
