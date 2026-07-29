import { Helmet } from 'react-helmet-async'
import { useParams, Link } from 'react-router-dom'
import { usePublishedBlogs, usePublishedCourses } from '../lib/useStore'
import {
  ArrowRight, Sparkles, CheckCircle2, Zap, GraduationCap
} from 'lucide-react'

function createSlug(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
}

export default function BlogDetailPage() {
  const { slug, id } = useParams()
  const routeParam = slug || id

  const blogs = usePublishedBlogs()
  const courses = usePublishedCourses()

  // Match by slug or id or fallback to first blog
  const article = blogs.find(b => 
    b.slug === routeParam || 
    String(b.id) === String(routeParam) ||
    createSlug(b.title) === routeParam
  ) || blogs[0]

  const articleSlug = article.slug || createSlug(article.title)

  // Promoted Courses linked by Admin (supports array of IDs or fallback)
  let promotedCourses = []
  if (Array.isArray(article?.promotedCourseIds) && article.promotedCourseIds.length > 0) {
    const ids = article.promotedCourseIds.map(String)
    promotedCourses = courses.filter(c => ids.includes(String(c.id)) || ids.includes(c.slug))
  } else if (article?.promotedCourseId) {
    const idStr = String(article.promotedCourseId)
    const found = courses.find(c => String(c.id) === idStr || c.slug === idStr)
    if (found) promotedCourses = [found]
  }

  // Fallback to first 2 published courses if none specified
  if (promotedCourses.length === 0 && courses.length > 0) {
    promotedCourses = courses.slice(0, 2)
  }

  // Suggested related articles
  const related = blogs.filter(b => (b.slug || String(b.id)) !== articleSlug).slice(0, 2)

  return (
    <>
      <Helmet>
        <title>{`${article.title} | ElevAIte Academy Insights`}</title>
        <meta name="description" content={article.excerpt} />
      </Helmet>

      {/* ── Executive Light Header Banner (Clean & Blended - No Back Button) ── */}
      <section className="pt-28 sm:pt-36 pb-12 sm:pb-16 bg-slate-50/90 border-b border-slate-200/80 relative overflow-hidden select-none">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Category Badge */}
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold px-3.5 py-1 rounded-full font-display uppercase tracking-wider">
              {article.category}
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display font-extrabold text-2xl sm:text-4xl lg:text-5xl text-slate-900 mb-6 leading-tight tracking-tight">
            {article.title}
          </h1>

          {/* Author Metadata Row */}
          <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-200/80 text-xs sm:text-sm text-slate-600 font-sans">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 font-bold flex items-center justify-center font-display shadow-2xs">
                {article.author ? article.author.charAt(0) : 'E'}
              </div>
              <div>
                <div className="font-bold text-slate-900 font-display">{article.author || 'ElevAIte Research'}</div>
                <div className="text-slate-400 text-xs">Published on {article.date || 'Jan 15, 2025'}</div>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-xs text-blue-700 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200/80 font-mono font-semibold">
              <Sparkles size={13} className="text-blue-600" /> Executive Research Series
            </div>
          </div>

        </div>
      </section>

      {/* ── Article Body Section ── */}
      <section className="py-12 sm:py-20 bg-slate-50/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-white rounded-3xl p-6 sm:p-12 border border-slate-200/90 shadow-sm mb-12">
            
            {/* Article Cover Image */}
            {article.image && (
              <div className="rounded-2xl overflow-hidden mb-8 border border-slate-200 shadow-sm max-h-[440px] relative">
                <img
                  src={article.image}
                  alt={article.title}
                  onError={(e) => { e.target.src = '/blog_genai.jpg' }}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Lead Summary Callout Box */}
            {article.excerpt && (
              <div className="p-6 rounded-2xl bg-blue-50/80 border-l-4 border-blue-600 mb-10 shadow-2xs">
                <span className="text-[11px] font-bold text-blue-700 uppercase tracking-widest font-display block mb-1">
                  Executive Summary
                </span>
                <p className="text-slate-900 font-display font-bold text-base sm:text-lg leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
            )}

            {/* Detailed Article Body (Supports Full HTML & CSS) */}
            {article.content ? (
              <div
                className="article-html-body text-slate-700 text-sm sm:text-base leading-relaxed font-sans space-y-6 [&_h1]:text-2xl [&_h1]:sm:text-3xl [&_h1]:font-extrabold [&_h1]:font-display [&_h1]:text-slate-900 [&_h1]:mt-8 [&_h1]:mb-4 [&_h2]:text-xl [&_h2]:sm:text-2xl [&_h2]:font-bold [&_h2]:font-display [&_h2]:text-slate-900 [&_h2]:mt-8 [&_h2]:mb-3 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:font-display [&_h3]:text-slate-900 [&_h3]:mt-6 [&_h3]:mb-2 [&_p]:mb-4 [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ul]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2 [&_ol]:mb-4 [&_li]:leading-relaxed [&_blockquote]:border-l-4 [&_blockquote]:border-blue-600 [&_blockquote]:bg-slate-50 [&_blockquote]:p-4 [&_blockquote]:rounded-r-2xl [&_blockquote]:italic [&_blockquote]:my-6 [&_code]:bg-slate-100 [&_code]:text-blue-700 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded-md [&_code]:font-mono [&_code]:text-xs [&_pre]:bg-slate-900 [&_pre]:text-slate-100 [&_pre]:p-4 [&_pre]:rounded-2xl [&_pre]:overflow-x-auto [&_img]:rounded-2xl [&_img]:shadow-md [&_img]:my-6 [&_a]:text-blue-600 [&_a]:underline [&_a]:font-semibold"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            ) : (
              <div className="prose prose-slate max-w-none text-slate-700 text-sm sm:text-base leading-relaxed font-sans space-y-8">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 font-bold font-mono text-xs flex items-center justify-center flex-shrink-0">
                      01
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold font-display text-slate-900">
                      Industry Landscape & Production Paradigms
                    </h2>
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    As Artificial Intelligence and Machine Learning continue to reshape global corporate infrastructure, engineering leads and technical architects must evolve beyond theoretical models toward production-grade reliability. Organizations in finance, healthcare, and enterprise tech are actively restructuring their talent pools to prioritize practical execution over experimental prototypes.
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-8 h-8 rounded-xl bg-cyan-50 border border-cyan-100 text-cyan-600 font-bold font-mono text-xs flex items-center justify-center flex-shrink-0">
                      02
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold font-display text-slate-900">
                      Core Technical Pillars & Implementation Roadmap
                    </h2>
                  </div>

                  <div className="grid gap-3 my-4">
                    <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-slate-900 font-display block mb-0.5">High-Performance Vector Pipelines</strong>
                        <span className="text-xs sm:text-sm text-slate-600">Optimizing dense vector embedding indexing, hybrid BM25 + dense search, and custom re-ranking models for sub-100ms response times.</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                      <CheckCircle2 className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-slate-900 font-display block mb-0.5">Autonomous Multi-Agent Systems</strong>
                        <span className="text-xs sm:text-sm text-slate-600">Building resilient, self-correcting agentic workflows with explicit human-in-the-loop guardrails and token governance.</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-slate-900 font-display block mb-0.5">Zero-Trust Cloud Integration</strong>
                        <span className="text-xs sm:text-sm text-slate-600">Deploying LLMs and MLOps pipelines inside private VPCs with strict encryption at rest and enterprise governance controls.</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-8 h-8 rounded-xl bg-purple-50 border border-purple-100 text-purple-600 font-bold font-mono text-xs flex items-center justify-center flex-shrink-0">
                      03
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold font-display text-slate-900">
                      Strategic Conclusion & Upskilling Guidance
                    </h2>
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    To sustain engineering velocity in 2025 and 2026, enterprise L&D teams must partner with specialized training organizations that combine live SME mentorship with hands-on 24/7 cloud labs.
                  </p>
                </div>
              </div>
            )}

            {/* Promoted Courses Callout Banner Section */}
            {promotedCourses.length > 0 && (
              <div className="mt-12 pt-8 border-t border-slate-200/90">
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-200/80 text-blue-600 flex items-center justify-center">
                    <Zap size={16} />
                  </span>
                  <div>
                    <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 leading-tight">
                      {article?.promotedCtaTitle || 'Recommended Executive Masterclasses'}
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm font-sans">
                      Explore production-ready programs aligned with the concepts in this article.
                    </p>
                  </div>
                </div>

                <div className={`grid gap-6 ${promotedCourses.length > 1 ? 'md:grid-cols-2' : 'grid-cols-1'}`}>
                  {promotedCourses.map(course => {
                    const courseSlug = course.slug || createSlug(course.title)

                    return (
                      <div
                        key={course.id}
                        className="bg-slate-950 text-white rounded-3xl overflow-hidden border border-slate-800 shadow-xl flex flex-col justify-between relative group hover:border-blue-500/50 transition-all"
                      >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

                        {/* Course Image Header */}
                        <div className="relative h-44 overflow-hidden bg-slate-900">
                          <img
                            src={course.image || '/blog_genai.jpg'}
                            alt={course.title}
                            onError={e => { e.target.src = '/blog_genai.jpg' }}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                          
                          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                            <span className="bg-white/90 backdrop-blur-md text-slate-950 text-[11px] font-extrabold px-3 py-0.5 rounded-full font-display">
                              {course.category}
                            </span>
                            {course.badge && (
                              <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider font-display flex items-center gap-1">
                                <Sparkles size={11} /> {course.badge}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Content Box */}
                        <div className="p-6 flex flex-col flex-1 relative z-10">
                          <h4 className="font-display font-extrabold text-lg text-white mb-3 leading-snug group-hover:text-cyan-300 transition-colors">
                            {course.title}
                          </h4>

                          {(course.skills || []).length > 0 && (
                            <div className="mb-6 flex-1">
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5 font-display">
                                Core Capabilities:
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {(course.skills || []).slice(0, 4).map(skill => (
                                  <span key={skill} className="px-2.5 py-0.5 rounded-md bg-slate-900 text-slate-300 text-[11px] font-medium border border-slate-800">
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Action Buttons */}
                          <div className="flex gap-2.5 pt-4 border-t border-slate-800/80 mt-auto">
                            <Link to={`/enroll/${courseSlug}`} className="flex-1">
                              <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-xs font-bold font-display shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer">
                                <GraduationCap size={15} />
                                <span>Enroll Now</span>
                              </button>
                            </Link>

                            <Link to={`/courses?course=${courseSlug}`} className="flex-1">
                              <button className="w-full py-2.5 rounded-xl border border-slate-700 hover:bg-slate-900 text-slate-300 hover:text-white text-xs font-bold font-display transition-colors cursor-pointer text-center">
                                View Program
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

          </div>

          {/* Related Articles Grid */}
          {related.length > 0 && (
            <div>
              <h3 className="font-display font-extrabold text-2xl text-slate-900 mb-6">
                Related Technical Editorial
              </h3>
              <div className="grid sm:grid-cols-2 gap-6">
                {related.map(item => {
                  const itemSlug = item.slug || createSlug(item.title)
                  return (
                    <Link
                      key={item.id}
                      to={`/blog/${itemSlug}`}
                      className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-blue-500/40 transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full font-display mb-3 inline-block">
                          {item.category}
                        </span>
                        <h4 className="font-display font-bold text-slate-900 text-lg mb-2 leading-snug group-hover:text-blue-600 transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-slate-500 text-xs font-sans line-clamp-2 mb-4">
                          {item.excerpt}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs font-bold text-blue-600 font-display">
                        <span>Read Article</span>
                        <ArrowRight size={14} />
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          )}

        </div>
      </section>
    </>
  )
}
