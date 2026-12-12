function Maintitle(data) {

  return (
    <>
    <section className="flex flex-col px-40 py-20">

      <h1 className="text-5xl font-heading font-bold mb-8">
        {data.titleone} <span className="text-primary">{data.titletwo}.</span>
      </h1>

      <p className="font-body text-text-muted text-lg leading-relaxed">
        {data.description}
      </p>
  </section>
  </>

  )
}

export default Maintitle;