import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { features } from "../data/channels";
import { byId, comparison } from "../data";
import { Heading, SpecimenImage } from "../components/common";
export default function Topics() {
  return (
    <section className="wrap section" id="topics">
      <Heading title="专题策划" en="Featured Comparisons" />
      <div className="topics">
        {features.map((f) => (
          <Link key={f.title} to={comparison(f.ids)}>
            <SpecimenImage e={byId[f.ids[0]]} />
            <div>
              <small>专题对比 · {f.ids.length} 个词条</small>
              <h3>{f.title}</h3>
              <p>{f.detail}</p>
            </div>
            <ArrowUpRight />
          </Link>
        ))}
      </div>
    </section>
  );
}
