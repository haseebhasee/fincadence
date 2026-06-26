import React, { useState, useMemo } from "react";
import { Search, Heart, Bookmark, Eye, Clock, MessageSquare, ArrowLeft, ArrowUpRight, Send, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { blogPosts } from "../data/blogData";
import { BlogPost, Comment } from "../types";
import { FadeIn, Magnet } from "./MotionComponents";
import { navigationCategories } from "../data/categoriesData";
import { 
  ResponsiveContainer, 
  AreaChart, Area, 
  LineChart, Line, 
  BarChart, Bar, 
  XAxis, YAxis, Tooltip, CartesianGrid 
} from "recharts";

interface FeaturedPostsProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  selectedSubcategory: string;
  onSelectSubcategory: (subcategory: string) => void;
}

export default function FeaturedPosts({ 
  selectedCategory, 
  onSelectCategory,
  selectedSubcategory,
  onSelectSubcategory
}: FeaturedPostsProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  
  // States for user interactivity on posts (persisted in local storage or component state)
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});
  const [bookmarkedPosts, setBookmarkedPosts] = useState<Record<string, boolean>>({});
  const [postLikesCount, setPostLikesCount] = useState<Record<string, number>>({});
  const [postComments, setPostComments] = useState<Record<string, Comment[]>>({});

  // Comment Form States
  const [commentName, setCommentName] = useState("");
  const [commentText, setCommentText] = useState("");
  const [commentSuccess, setCommentSuccess] = useState(false);

  // Categories list for filter
  const filterCategories = ["All", "Banking", "Investing", "Credit Cards", "Loans", "Insurance & Budgeting"];

  // Filter & Search logic
  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory = 
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesSubcategory = 
        selectedSubcategory === "All" || post.subcategory === selectedSubcategory;
      const matchesSearch = 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.summary.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSubcategory && matchesSearch;
    });
  }, [selectedCategory, selectedSubcategory, searchQuery]);

  // Handle Likes
  const handleLike = (postId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const isLiked = likedPosts[postId];
    setLikedPosts(prev => ({ ...prev, [postId]: !isLiked }));
    setPostLikesCount(prev => {
      const baseLikes = prev[postId] !== undefined ? prev[postId] : blogPosts.find(p => p.id === postId)?.likes || 0;
      return { ...prev, [postId]: isLiked ? baseLikes - 1 : baseLikes + 1 };
    });
  };

  // Handle Bookmark
  const handleBookmark = (postId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setBookmarkedPosts(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  // Get current likes count for a post
  const getLikesCount = (post: BlogPost) => {
    return postLikesCount[post.id] !== undefined ? postLikesCount[post.id] : post.likes;
  };

  // Get all comments for a post (including newly added ones)
  const getComments = (post: BlogPost) => {
    return postComments[post.id] || post.comments;
  };

  // Handle Comment Submission
  const handleAddComment = (e: React.FormEvent, postId: string) => {
    e.preventDefault();
    if (!commentName.trim() || !commentText.trim()) return;

    const newComment: Comment = {
      id: `new-${Date.now()}`,
      author: commentName.trim(),
      role: "Fincadence Reader",
      text: commentText.trim(),
      date: "Today"
    };

    setPostComments(prev => {
      const currentComments = prev[postId] || blogPosts.find(p => p.id === postId)?.comments || [];
      return {
        ...prev,
        [postId]: [newComment, ...currentComments]
      };
    });

    setCommentText("");
    setCommentSuccess(true);
    setTimeout(() => setCommentSuccess(false), 2500);
  };

  // Custom Chart Tooltip
  const CustomChartTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#0C0C0C]/95 border border-white/10 px-4 py-3 rounded-lg shadow-xl backdrop-blur-md">
          <p className="text-xs font-mono text-[#D7E2EA]/40 mb-1">{label}</p>
          <p className="text-sm font-sans font-bold text-[#00C853] flex items-center space-x-1.5">
            <span>Primary Strategy:</span>
            <span>${payload[0].value.toLocaleString()}</span>
          </p>
          {payload[1] && (
            <p className="text-sm font-sans font-bold text-[#FFD700] flex items-center space-x-1.5 mt-1">
              <span>Alternative / Legacy:</span>
              <span>${payload[1].value.toLocaleString()}</span>
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <section id="featured-insights" className="relative bg-[#0C0C0C] py-24 px-6 md:px-12 border-b border-white/5">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#00C853] mb-3 block">
              Fiduciary Knowledge Vault
            </span>
            <h2 className="text-[clamp(2rem,3.5vw,3rem)] leading-tight font-extrabold text-white tracking-tight font-sans">
              Latest Insights<span className="text-[#00C853]">.</span>
            </h2>
            <p className="text-[#D7E2EA]/60 max-w-lg mt-2 font-sans">
              Rigorous empirical articles comparing yields, fee drag, and point arbitrage to optimize your wealth.
            </p>
          </div>

          {/* Live Search bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#D7E2EA]/40" />
            <input
              type="text"
              placeholder="Search financial analysis..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/[0.03] hover:bg-white/[0.05] focus:bg-white/[0.06] border border-white/10 rounded-full py-3.5 pl-11 pr-5 text-sm text-white placeholder-[#D7E2EA]/30 outline-hidden focus:border-[#00C853]/40 focus:ring-1 focus:ring-[#00C853]/10 transition-all font-sans"
            />
          </div>
        </div>

        {/* Category Selector Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-6 border-b border-white/5 pb-6">
          {filterCategories.map((category) => (
            <button
              key={category}
              onClick={() => {
                onSelectCategory(category);
                onSelectSubcategory("All");
              }}
              className={`px-5 py-2.5 rounded-full text-xs uppercase font-mono font-medium tracking-wider cursor-pointer transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-gradient-to-r from-[#00C853]/20 to-[#FFD700]/10 border-[#00C853]/40 text-[#00C853] shadow-[0_4px_20px_rgba(0,200,83,0.1)]"
                  : "border-white/5 text-[#D7E2EA]/50 hover:text-white hover:border-white/10 hover:bg-white/[0.02]"
              } border`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Subcategory Selector Filters (Capsules underneath) */}
        {selectedCategory !== "All" && (
          <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-white/5 pl-2">
            <span className="text-xs font-mono uppercase text-[#D7E2EA]/40 mr-2 flex items-center">
              Subcategories:
            </span>
            <button
              onClick={() => onSelectSubcategory("All")}
              className={`px-4 py-1.5 rounded-full text-xs font-mono cursor-pointer transition-all duration-300 ${
                selectedSubcategory === "All"
                  ? "bg-[#00C853]/15 border-[#00C853]/30 text-[#00C853]"
                  : "border-white/5 text-[#D7E2EA]/50 hover:text-white hover:border-white/10 hover:bg-white/[0.01]"
              } border`}
            >
              All {selectedCategory}
            </button>
            {navigationCategories
              .find((cat) => cat.value === selectedCategory)
              ?.subcategories.map((sub) => (
                <button
                  key={sub.value}
                  onClick={() => onSelectSubcategory(sub.value)}
                  className={`px-4 py-1.5 rounded-full text-xs font-mono cursor-pointer transition-all duration-300 ${
                    selectedSubcategory === sub.value
                      ? "bg-[#00C853]/15 border-[#00C853]/30 text-[#00C853]"
                      : "border-white/5 text-[#D7E2EA]/50 hover:text-white hover:border-white/10 hover:bg-white/[0.01]"
                  } border`}
                >
                  {sub.name}
                </button>
              ))}
          </div>
        )}

        {/* 3-Column Glassmorphism Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, i) => {
            const isLiked = likedPosts[post.id];
            const isBookmarked = bookmarkedPosts[post.id];
            
            return (
              <FadeIn delay={i * 0.1} key={post.id}>
                <div
                  onClick={() => {
                    setSelectedPost(post);
                    setCommentName("");
                    setCommentText("");
                  }}
                  className="group relative h-full rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 p-6 flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_40px_rgba(0,200,83,0.03)] backdrop-blur-md overflow-hidden"
                >
                  {/* Subtle top glow bar */}
                  <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#00C853]/20 to-transparent group-hover:via-[#00C853]/60 transition-all duration-700" />
                  
                  <div>
                    {/* Meta Category and Date */}
                    <div className="flex items-center justify-between mb-4.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] font-mono tracking-widest text-[#00C853] uppercase font-bold">
                          {post.category}
                        </span>
                        {post.subcategory && (
                          <>
                            <span className="text-white/25 text-[10px] font-mono">•</span>
                            <span className="text-[10px] font-mono text-[#D7E2EA]/50">
                              {post.subcategory}
                            </span>
                          </>
                        )}
                      </div>
                      <div className="flex items-center space-x-1.5 text-[#D7E2EA]/40 text-xs font-mono">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold font-sans text-white group-hover:text-[#00C853] transition-colors duration-300 leading-snug mb-3">
                      {post.title}
                    </h3>

                    {/* Summary (Increased weight for legibility) */}
                    <p className="text-sm font-sans font-normal leading-relaxed text-[#D7E2EA]/70 mb-6">
                      {post.summary}
                    </p>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="flex items-center justify-between pt-6 border-t border-white/5">
                    {/* Author */}
                    <div className="flex items-center space-x-3">
                      <img
                        src={post.author.avatar}
                        alt={post.author.name}
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 rounded-full border border-white/10 object-cover"
                      />
                      <div>
                        <p className="text-xs font-bold text-white font-sans">{post.author.name}</p>
                        <p className="text-[9px] font-mono text-[#D7E2EA]/40 uppercase tracking-wider">{post.author.role}</p>
                      </div>
                    </div>

                    {/* Micro triggers */}
                    <div className="flex items-center space-x-3.5">
                      <button
                        onClick={(e) => handleLike(post.id, e)}
                        className={`flex items-center space-x-1 text-xs font-mono ${
                          isLiked ? "text-[#00C853]" : "text-[#D7E2EA]/40 hover:text-white"
                        } transition-colors`}
                      >
                        <Heart className={`w-4 h-4 ${isLiked ? "fill-[#00C853]" : ""}`} />
                        <span>{getLikesCount(post)}</span>
                      </button>
                      
                      <button
                        onClick={(e) => handleBookmark(post.id, e)}
                        className={`p-1.5 rounded-full ${
                          isBookmarked ? "text-[#FFD700] bg-white/5" : "text-[#D7E2EA]/40 hover:text-white"
                        } transition-colors`}
                      >
                        <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-[#FFD700]" : ""}`} />
                      </button>

                      <div className="text-[#D7E2EA]/40 group-hover:text-[#00C853] transition-colors">
                        <ArrowUpRight className="w-5 h-5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}

          {filteredPosts.length === 0 && (
            <div className="col-span-full py-16 text-center rounded-2xl border border-dashed border-white/10 bg-white/[0.01]">
              <p className="text-base text-[#D7E2EA]/40 font-mono">No analysis matches your current query.</p>
              <button 
                onClick={() => { setSearchQuery(""); onSelectCategory("All"); onSelectSubcategory("All"); }}
                className="mt-4 px-4 py-2 rounded-full border border-[#00C853]/20 text-xs font-mono uppercase tracking-wider text-[#00C853] hover:bg-[#00C853]/5 transition-colors"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>

        {/* FULL ARTICLE OVERLAY MODAL */}
        <AnimatePresence>
          {selectedPost && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#0C0C0C]/95 backdrop-blur-xl overflow-y-auto"
            >
              <div className="min-h-screen py-12 px-6 md:px-12 flex justify-center">
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 50, opacity: 0 }}
                  transition={{ type: "spring", damping: 25, stiffness: 120 }}
                  className="w-full max-w-4xl bg-white/[0.02] border border-white/10 rounded-3xl p-8 md:p-12 shadow-[0_25px_60px_rgba(0,0,0,0.8)] relative"
                >
                  {/* Floating Top Banner Close button */}
                  <div className="flex items-center justify-between mb-10 pb-6 border-b border-white/5">
                    <button
                      onClick={() => setSelectedPost(null)}
                      className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-[#D7E2EA]/60 hover:text-white transition-colors cursor-pointer group"
                    >
                      <ArrowLeft className="w-4 h-4 text-[#00C853] group-hover:-translate-x-1 transition-transform" />
                      <span>Exit Vault Reader</span>
                    </button>
                    <span className="text-[10px] font-mono text-[#D7E2EA]/30 uppercase tracking-widest">
                      [Document ID: {selectedPost.id}]
                    </span>
                  </div>

                  {/* Header Metas */}
                  <div className="flex flex-wrap items-center gap-3 md:gap-6 mb-6">
                    <span className="px-3 py-1 rounded-full bg-[#00C853]/10 border border-[#00C853]/20 text-xs font-mono font-bold text-[#00C853] uppercase">
                      {selectedPost.category}
                    </span>
                    <span className="text-xs font-mono text-[#D7E2EA]/40">{selectedPost.date}</span>
                    <span className="text-xs font-mono text-[#D7E2EA]/40">•</span>
                    <span className="text-xs font-mono text-[#D7E2EA]/40 flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      {selectedPost.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h1 className="text-3xl md:text-5xl font-extrabold font-sans text-white tracking-tight leading-tight mb-8">
                    {selectedPost.title}
                  </h1>

                  {/* Author Line */}
                  <div className="flex items-center space-x-4 mb-10 pb-8 border-b border-white/5">
                    <img
                      src={selectedPost.author.avatar}
                      alt={selectedPost.author.name}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-full border border-white/10 object-cover"
                    />
                    <div>
                      <p className="text-sm font-bold text-white font-sans">{selectedPost.author.name}</p>
                      <p className="text-xs font-mono text-[#D7E2EA]/50 uppercase tracking-wider">{selectedPost.author.role}</p>
                    </div>
                  </div>

                  {/* Summary Block */}
                  <div className="p-6 rounded-xl bg-white/[0.01] border-l-4 border-[#00C853] mb-10">
                    <p className="text-base font-sans font-medium text-white/90 italic leading-relaxed">
                      "{selectedPost.summary}"
                    </p>
                  </div>

                  {/* Paragraph Iteration with elegant spacing */}
                  <div className="space-y-6 text-base md:text-lg font-sans text-[#D7E2EA]/90 leading-relaxed mb-12">
                    {selectedPost.content.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>

                  {/* CHARTS CONTAINER (IF POST HAS CHART DATA) */}
                  {selectedPost.chartData && (
                    <div className="p-6 md:p-8 rounded-2xl bg-black/40 border border-white/5 mb-14">
                      <div className="flex items-center justify-between mb-6">
                        <div>
                          <p className="text-xs font-mono text-[#00C853] uppercase tracking-widest mb-1">Interactive Growth Curve</p>
                          <h4 className="text-lg font-bold font-sans text-white">Mathematical Modeling Projection</h4>
                        </div>
                        <span className="text-[10px] font-mono text-[#D7E2EA]/30 uppercase">Recharts Component</span>
                      </div>

                      {/* Chart Render Block */}
                      <div className="w-full h-72 md:h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          {selectedPost.chartType === "area" ? (
                            <AreaChart data={selectedPost.chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                              <defs>
                                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#00C853" stopOpacity={0.4}/>
                                  <stop offset="95%" stopColor="#00C853" stopOpacity={0}/>
                                </linearGradient>
                                <linearGradient id="colorBenchmark" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#FFD700" stopOpacity={0.15}/>
                                  <stop offset="95%" stopColor="#FFD700" stopOpacity={0}/>
                                </linearGradient>
                              </defs>
                              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                              <XAxis dataKey="label" stroke="#D7E2EA" strokeOpacity={0.3} style={{ fontSize: 10, fontFamily: "monospace" }} />
                              <YAxis stroke="#D7E2EA" strokeOpacity={0.3} style={{ fontSize: 10, fontFamily: "monospace" }} />
                              <Tooltip content={<CustomChartTooltip />} />
                              <Area type="monotone" dataKey="value" stroke="#00C853" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
                              {selectedPost.chartData[0].benchmark !== undefined && (
                                <Area type="monotone" dataKey="benchmark" stroke="#FFD700" strokeWidth={1.5} strokeDasharray="4 4" fillOpacity={1} fill="url(#colorBenchmark)" />
                              )}
                            </AreaChart>
                          ) : selectedPost.chartType === "line" ? (
                            <LineChart data={selectedPost.chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                              <XAxis dataKey="label" stroke="#D7E2EA" strokeOpacity={0.3} style={{ fontSize: 10, fontFamily: "monospace" }} />
                              <YAxis stroke="#D7E2EA" strokeOpacity={0.3} style={{ fontSize: 10, fontFamily: "monospace" }} />
                              <Tooltip content={<CustomChartTooltip />} />
                              <Line type="monotone" dataKey="value" stroke="#00C853" strokeWidth={3} dot={{ fill: "#00C853", r: 4 }} activeDot={{ r: 6 }} />
                              {selectedPost.chartData[0].benchmark !== undefined && (
                                <Line type="monotone" dataKey="benchmark" stroke="#FFD700" strokeWidth={2} strokeDasharray="5 5" dot={{ fill: "#FFD700", r: 3 }} />
                              )}
                            </LineChart>
                          ) : (
                            <BarChart data={selectedPost.chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                              <XAxis dataKey="label" stroke="#D7E2EA" strokeOpacity={0.3} style={{ fontSize: 10, fontFamily: "monospace" }} />
                              <YAxis stroke="#D7E2EA" strokeOpacity={0.3} style={{ fontSize: 10, fontFamily: "monospace" }} />
                              <Tooltip content={<CustomChartTooltip />} />
                              <Bar dataKey="value" fill="#00C853" radius={[4, 4, 0, 0]} maxBarSize={45} />
                              {selectedPost.chartData[0].benchmark !== undefined && (
                                <Bar dataKey="benchmark" fill="#FFD700" fillOpacity={0.3} radius={[4, 4, 0, 0]} maxBarSize={45} />
                              )}
                            </BarChart>
                          )}
                        </ResponsiveContainer>
                      </div>

                      <div className="flex flex-wrap gap-4 mt-4 justify-center text-xs font-mono">
                        <div className="flex items-center space-x-2">
                          <span className="w-3 h-1.5 bg-[#00C853] rounded-full" />
                          <span className="text-[#D7E2EA]/60">Fincadence Strategy Route</span>
                        </div>
                        {selectedPost.chartData[0].benchmark !== undefined && (
                          <div className="flex items-center space-x-2">
                            <span className="w-3 h-1.5 bg-[#FFD700] rounded-full" />
                            <span className="text-[#D7E2EA]/60">Traditional Legacy Bank Route</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Interactivity Bar */}
                  <div className="flex items-center justify-between py-6 border-y border-white/5 mb-14">
                    <div className="flex items-center space-x-8">
                      <button
                        onClick={() => handleLike(selectedPost.id)}
                        className={`flex items-center space-x-2 text-sm font-mono ${
                          likedPosts[selectedPost.id] ? "text-[#00C853]" : "text-[#D7E2EA]/60 hover:text-white"
                        } transition-colors`}
                      >
                        <Heart className={`w-5 h-5 ${likedPosts[selectedPost.id] ? "fill-[#00C853]" : ""}`} />
                        <span className="font-bold">{getLikesCount(selectedPost)} upvotes</span>
                      </button>

                      <div className="flex items-center space-x-2 text-sm font-mono text-[#D7E2EA]/60">
                        <MessageSquare className="w-5 h-5" />
                        <span>{getComments(selectedPost).length} responses</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleBookmark(selectedPost.id)}
                      className={`flex items-center space-x-2 text-sm font-mono ${
                        bookmarkedPosts[selectedPost.id] ? "text-[#FFD700]" : "text-[#D7E2EA]/60 hover:text-white"
                      } transition-colors`}
                    >
                      <Bookmark className={`w-5 h-5 ${bookmarkedPosts[selectedPost.id] ? "fill-[#FFD700]" : ""}`} />
                      <span>{bookmarkedPosts[selectedPost.id] ? "Bookmarked" : "Save Insight"}</span>
                    </button>
                  </div>

                  {/* RESPONSE COMMENTS BOARD */}
                  <div>
                    <h3 className="text-2xl font-bold font-sans text-white tracking-tight mb-8 flex items-center space-x-2.5">
                      <span>Reader Responses</span>
                      <span className="text-sm font-mono px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#D7E2EA]/60">
                        {getComments(selectedPost).length}
                      </span>
                    </h3>

                    {/* Add Comment Form */}
                    <form onSubmit={(e) => handleAddComment(e, selectedPost.id)} className="bg-white/[0.01] border border-white/5 p-6 rounded-2xl mb-10">
                      <p className="text-xs font-mono uppercase tracking-widest text-[#D7E2EA]/40 mb-4">Leave an empirical response</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <input
                          type="text"
                          placeholder="Your Name (e.g. Dr. John Carter)"
                          value={commentName}
                          onChange={(e) => setCommentName(e.target.value)}
                          required
                          className="w-full bg-white/[0.03] focus:bg-white/[0.05] border border-white/10 rounded-xl py-3 px-4 text-sm text-white placeholder-[#D7E2EA]/30 outline-hidden focus:border-[#00C853]/40 focus:ring-1 focus:ring-[#00C853]/10 transition-all font-sans"
                        />
                        <div className="flex items-center justify-end">
                          {commentSuccess && (
                            <motion.span 
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className="text-xs font-mono text-[#00C853] flex items-center space-x-1.5"
                            >
                              <Check className="w-4 h-4" />
                              <span>Response published successfully</span>
                            </motion.span>
                          )}
                        </div>
                      </div>

                      <textarea
                        rows={3}
                        placeholder="Write your analytical input, feedback, or general inquiries..."
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        required
                        className="w-full bg-white/[0.03] focus:bg-white/[0.05] border border-white/10 rounded-xl py-3 px-4 text-sm text-white placeholder-[#D7E2EA]/30 outline-hidden focus:border-[#00C853]/40 focus:ring-1 focus:ring-[#00C853]/10 transition-all font-sans resize-none mb-4"
                      />

                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-lg bg-[#00C853] text-[#0C0C0C] font-bold text-xs uppercase tracking-wider hover:bg-[#00E676] transition-all flex items-center space-x-2 cursor-pointer"
                      >
                        <span>Publish Response</span>
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </form>

                    {/* Comments List */}
                    <div className="space-y-6">
                      {getComments(selectedPost).map((comment) => (
                        <div 
                          key={comment.id}
                          className="p-6 rounded-2xl bg-white/[0.01] border border-white/5 flex flex-col justify-between"
                        >
                          <div className="flex items-start justify-between mb-3.5">
                            <div>
                              <h5 className="text-sm font-bold text-white font-sans">{comment.author}</h5>
                              {comment.role && (
                                <p className="text-[10px] font-mono text-[#00C853] uppercase tracking-wider mt-0.5">{comment.role}</p>
                              )}
                            </div>
                            <span className="text-xs font-mono text-[#D7E2EA]/30">{comment.date}</span>
                          </div>
                          <p className="text-sm font-sans text-[#D7E2EA]/75 leading-relaxed">
                            {comment.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Close floating button bottom */}
                  <div className="mt-16 pt-8 border-t border-white/5 flex justify-center">
                    <button
                      onClick={() => {
                        setSelectedPost(null);
                        window.scrollTo({ top: document.getElementById("featured-insights")?.offsetTop || 0, behavior: "smooth" });
                      }}
                      className="px-8 py-3 rounded-full border border-white/10 text-xs font-mono uppercase tracking-wider text-white hover:bg-white/5 transition-all cursor-pointer"
                    >
                      Close and return to Grid
                    </button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
