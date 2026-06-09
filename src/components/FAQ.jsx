export default function FAQ(){
  return(
    <section className="py-24">

      <div className="max-w-7xl mx-auto px-10 grid md:grid-cols-2 gap-20">

        <h2 className="text-6xl font-bold">
          How we work and how we deliver.
        </h2>

        <div>

          <details className="border-b py-6">
            <summary>How fast can crews be mobilized?</summary>
            <p className="mt-4">
              Within hours.
            </p>
          </details>

          <details className="border-b py-6">
            <summary>How do compliance checks work?</summary>
            <p className="mt-4">
              Automated verification.
            </p>
          </details>

        </div>

      </div>

    </section>
  );
}