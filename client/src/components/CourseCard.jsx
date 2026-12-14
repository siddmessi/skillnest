import { Link } from "react-router-dom";

export const formatPrice = (p) => (p > 0 ? `₹${p.toLocaleString("en-IN")}` : "Free");

// Course ki image: agar admin ne image URL diya hai to wahi, warna title/category se
// public/course-art/ ki matching illustration chun lo.
const byTitle = [
  ["react", "react"], ["javascript", "javascript"], ["html", "html-css"], ["node", "node"],
  ["ui/ux", "uiux"], ["design", "uiux"], ["python", "python-data"], ["data", "python-data"],
  ["speak", "speaking"], ["git", "git"],
];
const byCategory = {
  Web: "html-css", Backend: "node", Design: "uiux", Data: "python-data",
  "Soft Skills": "speaking", Tools: "git",
};
export const imageFor = (course) => {
  if (course.image) return course.image;
  const title = (course.title || "").toLowerCase();
  const hit = byTitle.find(([key]) => title.includes(key));
  const file = hit ? hit[1] : byCategory[course.category] || "generic";
  return `/course-art/${file}.svg`;
};

// Poora card ek link hai. Home, Courses aur Dashboard teeno jagah yahi use hota hai.
export default function CourseCard({ course, extra }) {
  return (
    <Link to={`/courses/${course._id}`} className="course">
      <img className="course-img" src={imageFor(course)} alt="" loading="lazy" />
      <div className="course-body">
        <p className="course-cat">{course.category}</p>
        <h3>{course.title}</h3>
        <p className="course-by">{course.instructor}</p>
        <p className="course-meta">{course.level} level, {course.duration}</p>
        {extra && <p className="course-extra">{extra}</p>}
        <div className="course-foot">
          <span className={course.price > 0 ? "price" : "price price-free"}>{formatPrice(course.price)}</span>
        </div>
      </div>
    </Link>
  );
}
