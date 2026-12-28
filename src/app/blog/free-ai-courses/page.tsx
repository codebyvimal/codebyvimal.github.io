import type { Metadata } from "next";
import Image from "next/image";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SectionTitle from "@/components/manixh/SectionTitle";
import {
  buildBlogPostingJsonLd,
  CANONICAL_URL,
  COURSE_STEPS,
  EXTRA_RESOURCES,
  isValidExternalUrl,
  OG_IMAGE,
  PAGE_COPY,
  PAGE_SEO,
  PUBLISH_DATE,
  type CourseCardItem,
} from "@/lib/free-ai-courses";
import "./blog-page.css";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_SEO.title,
  },
  description: PAGE_SEO.description,
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    type: "article",
    url: CANONICAL_URL,
    title: PAGE_SEO.title,
    description: PAGE_SEO.description,
    siteName: "Vimal Prasath",
    locale: "en_IN",
    publishedTime: PUBLISH_DATE,
    authors: ["Vimal Prasath"],
    images: [
      {
        url: OG_IMAGE.url,
        width: OG_IMAGE.width,
        height: OG_IMAGE.height,
        type: OG_IMAGE.type,
        alt: OG_IMAGE.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_SEO.title,
    description: PAGE_SEO.description,
    creator: "@codebyvimal",
    images: [
      {
        url: OG_IMAGE.url,
        alt: OG_IMAGE.alt,
      },
    ],
  },
};

function CourseCard({
  course,
  isFirst = false,
}: {
  course: CourseCardItem;
  isFirst?: boolean;
}) {
  const hasValidLink = isValidExternalUrl(course.url);
  const content = (
    <>
      <div className={`course-card-media course-media-${course.imageTone}`}>
        <Image
          src={course.image}
          alt={course.imageAlt}
          width={course.imageWidth}
          height={course.imageHeight}
          loading={isFirst ? "eager" : undefined}
          className={
            course.imageFit === "cover"
              ? "course-card-img course-card-img-cover"
              : "course-card-img"
          }
        />
      </div>
      <div className="course-card-body">
        <h3 className="course-card-title">{course.title}</h3>
        <p className="course-card-provider">{course.provider}</p>
        <p className="course-card-desc">{course.description}</p>
        {course.note ? <p className="course-card-note">{course.note}</p> : null}
        <span className="course-card-tag">{course.tag}</span>
      </div>
    </>
  );

  if (!hasValidLink) {
    return (
      <a
        role="link"
        aria-disabled="true"
        tabIndex={0}
        className="course-card"
        data-pending-link={course.url}
      >
        {content}
      </a>
    );
  }

  return (
    <a
      href={course.url}
      target="_blank"
      rel="noopener"
      className="course-card"
    >
      {content}
    </a>
  );
}

export default function FreeAiCoursesPage() {
  const blogPostingJsonLd = buildBlogPostingJsonLd();

  return (
    <div id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader active="blog" />
      <main id="main">
        <article className="container blog-article">
          <header className="blog-header">
            <h1 className="blog-title">{PAGE_COPY.title}</h1>
            <p className="blog-byline">{PAGE_COPY.byline}</p>
            <p className="blog-intro">{PAGE_COPY.intro}</p>
          </header>

          {COURSE_STEPS.map((step, stepIndex) => (
            <section className="blog-step" id={step.id} key={step.id}>
              <SectionTitle>{step.heading}</SectionTitle>
              <p className="blog-step-lead">{step.lead}</p>
              <div className="course-grid">
                {step.courses.map((course, courseIndex) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    isFirst={stepIndex === 0 && courseIndex === 0}
                  />
                ))}
              </div>
            </section>
          ))}

          <section className="blog-step blog-more" id="want-more">
            <SectionTitle>{PAGE_COPY.wantMoreHeading}</SectionTitle>
            <ul className="extra-links">
              {EXTRA_RESOURCES.map((item) => (
                <li key={item.url}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener"
                    className="extra-link"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <p className="blog-closing">{PAGE_COPY.closingLine}</p>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
