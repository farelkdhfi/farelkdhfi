import { skillsData } from '../data/personalData';

const About = () => {
  const categories = [...new Set(skillsData.map((skill) => skill.category))];

  return (
    <section
      id="about"
      className="
        bg-[#f5f5f2]
        px-5
        py-20
        sm:px-8
        sm:py-28
        lg:px-10
        lg:py-32
      "
    >
      <div className="mx-auto max-w-7xl">
        {/* ================= ABOUT INTRO ================= */}
        <div
          className="
            grid
            gap-10
            lg:grid-cols-[0.75fr_1.25fr]
            lg:gap-24
          "
        >
          {/* Left */}
          <div>
            <p
              className="
                text-[9px]
                font-medium
                uppercase
                tracking-[0.18em]
                text-neutral-400
                sm:text-[10px]
                sm:tracking-[0.2em]
              "
            >
              03 — About
            </p>

            <div className="mt-4 max-w-xs sm:mt-6">
              <p
                className="
                  text-[12px]
                  leading-5
                  text-neutral-500
                  sm:text-sm
                  sm:leading-7
                "
              >
                I build end-to-end web products, combining thoughtful interfaces with secure backend logic, database design, and automated testing.
              </p>
            </div>
          </div>

          {/* Right */}
          <div>
            <h2
              className="
                max-w-4xl
                text-[clamp(2.15rem,8vw,3.5rem)]
                font-medium
                leading-[1]
                tracking-[-0.055em]
                text-neutral-950
                sm:text-5xl
                sm:leading-[1.05]
                lg:text-6xl
                lg:leading-[1.08]
              "
            >
              I’m a Full Stack Developer who turns complex ideas into{' '}
              <span className="text-neutral-400">
                useful digital products.
              </span>
            </h2>

            {/* Focus / Currently */}
            <div
              className="
                mt-9
                grid
                gap-8
                border-t
                border-black/[0.08]
                pt-6
                sm:mt-12
                sm:grid-cols-2
                sm:gap-10
                sm:pt-8
              "
            >
              {/* Focus */}
              <div>
                <p
                  className="
                    text-[8px]
                    uppercase
                    tracking-[0.16em]
                    text-neutral-400
                    sm:text-[9px]
                    sm:tracking-[0.18em]
                  "
                >
                  Focus
                </p>

                <p
                  className="
                    mt-2.5
                    text-[12px]
                    leading-5
                    text-neutral-600
                    sm:mt-3
                    sm:text-sm
                    sm:leading-6
                  "
                >
                  React and Next.js applications, API design, payment integrations, real-time systems, and secure PostgreSQL workflows.
                </p>
              </div>

              {/* Currently */}
              <div>
                <p
                  className="
                    text-[8px]
                    uppercase
                    tracking-[0.16em]
                    text-neutral-400
                    sm:text-[9px]
                    sm:tracking-[0.18em]
                  "
                >
                  Currently
                </p>

                <p
                  className="
                    mt-2.5
                    text-[12px]
                    leading-5
                    text-neutral-600
                    sm:mt-3
                    sm:text-sm
                    sm:leading-6
                  "
                >
                  Co-founding Skripsimu and building full-stack products with TypeScript, Node.js, and PostgreSQL. Expanding my practical experience with NestJS and independent backend services.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ================= TECHNICAL TOOLKIT ================= */}
        <div
          className="
            mt-20
            border-t
            border-black/[0.08]
            pt-7
            sm:mt-32
            sm:pt-8
          "
        >
          {/* Toolkit Header */}
          <div
            className="
              mb-7
              flex
              items-center
              justify-between
              gap-4
              sm:mb-10
            "
          >
            <p
              className="
                text-[9px]
                font-medium
                uppercase
                tracking-[0.18em]
                text-neutral-400
                sm:text-[10px]
                sm:tracking-[0.2em]
              "
            >
              Technical Toolkit
            </p>

            <p
              className="
                shrink-0
                text-[8px]
                uppercase
                tracking-[0.13em]
                text-neutral-400
                sm:text-[10px]
                sm:tracking-[0.15em]
              "
            >
              {skillsData.length} skills
            </p>
          </div>

          {/* Skills Grid */}
          <div
            className="
              grid
              grid-cols-1
              border-t
              border-black/[0.08]
              sm:grid-cols-2
              lg:grid-cols-3
            "
          >
            {categories.map((category) => (
              <div
                key={category}
                className="min-w-0 border-b border-black/[0.08] py-6 sm:px-6 sm:py-7"
              >
                <h3 className="text-base font-medium tracking-[-0.035em] text-neutral-950 sm:text-lg">
                  {category}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {skillsData.filter((skill) => skill.category === category).map((skill) => (
                    <li key={skill.name} className="rounded-full border border-black/10 px-3 py-1 text-xs leading-5 text-neutral-600">
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;