
export default function Banner() {
  return (
    <section className="container text-center">
        <h1 className="tracking-tight text-[96px] w-lg mx-auto">About <span className="text-[#CD4631] text-[96px]">Pod of Cast</span></h1>
        <p className="w-78 mx-auto">We cover all kinds of categories and a weekly special guest.</p>

        <div className="flex gap-5">
            <button>BECOME SPONSOR</button>
            <button>SUBSCRIBE</button>
        </div>
    </section>
  )
}
