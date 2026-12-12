"use client";
import { useState } from "react";
import { findCourses } from "../content/courses";
import { messages } from "../content/messages";
import { pageUrl, type Locale } from "../config/routes";
import { CourseCard } from "../components/editorial";
import { EmptyState, Input, Select } from "../components/ui";
export function Catalog({ locale }: { locale: Locale }) {
  const t = messages[locale];
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("");
  const results = findCourses(locale, query, level, category);
  return (
    <>
      <div className="filters">
        <label>
          {t.search}
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label>
          {t.level}
          <Select
            value={level}
            onChange={(event) => setLevel(event.target.value)}
          >
            <option value="">{t.all}</option>
            {["A1", "A2", "B1"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </Select>
        </label>
        <label>
          {t.category}
          <Select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">{t.all}</option>
            {Object.entries(t.categories).map(([key, title]) => (
              <option value={key} key={key}>
                {title}
              </option>
            ))}
          </Select>
        </label>
      </div>
      <div className="grid-cards mt-6">
        {results.map((course) => (
          <CourseCard
            key={course.slug}
            {...course[locale]}
            level={course.level}
            href={pageUrl(locale, "courses", course.slug)}
            action={t.seeCourse}
          />
        ))}
      </div>
      {results.length === 0 && <EmptyState>{t.empty}</EmptyState>}
    </>
  );
}
