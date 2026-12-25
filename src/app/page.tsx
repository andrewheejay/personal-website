import RobotFigure from "./components/RobotFigure";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const contactLinks = [
  { href: "mailto:andrew@duetlabs.co", label: "andrew@duetlabs.co" },
  { href: "https://github.com/andrewheejay", label: "github" },
  { href: "https://www.linkedin.com/in/andrewheejay/", label: "linkedin" },
  { href: "https://x.com/andrewheejay", label: "twitter" },
];

export default function Home() {
  return (
    <div className="lowercase">
      <RobotFigure />

      <section className="space-y-flow max-w-measure">
        <p>
          <strong>hey, i&apos;m andrew.</strong> cofounder &amp; cto @{" "}
          <a href="https://duetlabs.co" {...ext}>
            duet labs
          </a>{" "}
          (a16z sr008).
        </p>
        <p>
          what can a machine learn from watching two people work together that
          it can&apos;t learn from watching either person alone?
        </p>
        <p>
          we&apos;ve raised $1.5m to find out. we&apos;re teaching robots to
          collaborate by watching humans do the same.
        </p>
        <p>
          grew up in seoul. left penn (math + cs) to build duet. z fellow and
          pareto fellow.
        </p>
        <p>
          previously, i worked on{" "}
          <a href="https://github.com/andrewheejay/motion-segmentation" {...ext}>
            human motion segmentation
          </a>{" "}
          and{" "}
          <a href="https://github.com/andrewheejay/Authentivox" {...ext}>
            real-time voice phishing detection
          </a>
          . lately, i&apos;ve been{" "}
          <a href="https://github.com/andrewheejay/act-weight-editing" {...ext}>
            editing robot policies without retraining
          </a>{" "}
          and contributing to{" "}
          <a href="https://github.com/pytorch/rl/pulls?q=is%3Apr+author%3Aandrewheejay" {...ext}>
            pytorch&apos;s torchrl
          </a>
          .
        </p>
        <p>
          sometimes i write about{" "}
          <a href="https://substack.com/@andrewheejay/p-228645671" {...ext}>
            caves and apples
          </a>
          .
        </p>
        <p className="!mt-[1.3em] italic text-muted">
          two are better than one, because they have a good reward for their
          toil.
        </p>
      </section>

      <p className="mt-section">
        {contactLinks.map((link, index) => (
          <span key={link.href}>
            {index > 0 && <span className="text-muted"> · </span>}
            <a href={link.href} {...(link.href.startsWith("http") ? ext : {})}>
              {link.label}
            </a>
          </span>
        ))}
      </p>
    </div>
  );
}
