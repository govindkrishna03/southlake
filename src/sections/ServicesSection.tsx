import { PinContainer } from "@/components/ui/3d-pin";
export default function Services() {
  const services = [
    {
      title: "Cloud Infrastructure",
      desc: "Scalable AWS/Azure architectures designed for 99.9% uptime.",
      link: "/services/cloud"
    },
    {
      title: "Cyber Security",
      desc: "End-to-end encryption and identity management systems.",
      link: "/services/security"
    },
    {
      title: "System Design",
      desc: "Distributed systems built for massive data throughput.",
      link: "/services/design"
    }
  ];

  return (
    <section className="py-20 px-10">
      <h2 className="text-4xl font-bold text-center mb-20 text-[var(--foreground)]">Our Core Expertise</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-20 justify-items-center">
        {services.map((s, i) => (
          <PinContainer key={i} title={s.title} href={s.link}>
            <div className="flex basis-full flex-col p-4 tracking-tight text-slate-100/50 sm:basis-1/2 w-[20rem] h-[20rem]">
              <h3 className="max-w-xs !pb-2 !m-0 font-bold text-base text-[var(--foreground)]">
                {s.title}
              </h3>
              <div className="text-base !m-0 !p-0 font-normal">
                <span className="text-[var(--foreground)] opacity-60">
                  {s.desc}
                </span>
              </div>
              {/* Optional: Add a small icon or image here */}
              <div className="flex flex-1 w-full rounded-lg mt-4 bg-gradient-to-br from-emerald-500/20 to-green-500/20" />
            </div>
          </PinContainer>
        ))}
      </div>
    </section>
  );
}