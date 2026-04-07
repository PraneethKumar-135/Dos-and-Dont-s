"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import right_arrow from "../../../public/assets/arrow-up-right.svg";
import arrow_down from "../../../public/assets/arrow-down.svg";
import Avatar from "../../../public/assets/default-avatar.svg";
import styles from "@/(routes)/blog/blog.module.css";
import searchImg from "../../../public/assets/search.svg";
import imageDefault from "../../../public/assets/Blog-Default-Thumbnail.png";

import Link from "next/link";
import { getBlogs } from "@/data/blogs-get";

export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function BlogList({
  initialPosts,
  totalPages,
  isAuthorPage = false,
  authorId = null,
  isCategoryPage = false,
  categoryId = null,
  category = null,
  author = null,
}) {
  const [posts, setPosts] = useState(initialPosts);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [Input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [totalPagesState, setTotalPagesState] = useState(totalPages);
  const [navigating, setNavigating] = useState(false);

  useEffect(() => {
    const trimmedSearch = search.trim();

    if (!trimmedSearch) {
      setPosts(initialPosts);
      setPage(1);
      setTotalPagesState(totalPages);
      setHasSearched(false);
      return;
    }

    const fetchSearchResults = async () => {
      setLoading(true);
      setHasSearched(true);
      const data = await getBlogs(1, 3, {
        search: trimmedSearch,
        authorId,
        categoryId,
      });

      setPosts(data.posts);
      setTotalPagesState(data.totalPages);
      setPage(1);
      setLoading(false);
    };
    const delay = setTimeout(fetchSearchResults, 400);
    return () => clearTimeout(delay);
  }, [search, authorId, categoryId, initialPosts, totalPages]);

  const PER_PAGE = 9;
  const loadMore = async () => {
    if (loading || page >= totalPages) return;
    setLoading(true);
    const nextPage = page + 1;
    const data = await getBlogs(nextPage, PER_PAGE, {
      search,
      authorId,
      categoryId,
    });
    setPosts((prev) => [...prev, ...data.posts]);
    setPage(nextPage);
    setLoading(false);
  };
  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(Input.trim());
    setPage(1);
  };
  return (
    <>
      <section>
        <div
          className={`${styles.headingCont} bg-[#ECF1FF] flex flex-col justify-center items-center`}
        >
          {isCategoryPage ? (
            <>
              <h1 className="bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent block text-[2.5rem] md:text-6xl font-bold mt-[14.2px] pb-2  text-center">
                Category: {category?.name}
              </h1>
            </>
          ) : isAuthorPage ? (
            <>
              <h1 className="bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent block text-[2.5rem] md:text-6xl font-bold mt-[14.2px]  pb-2  text-center">
                Author: {author?.name}
              </h1>
            </>
          ) : (
            <>
              <h1 className="bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent block text-[2.5rem] md:text-6xl font-bold mt-[14.2px]  pb-2  text-center">
                Insights & Guides
              </h1>
              <p className="text-[#1E1E1E] text-xl text-gray-600  max-w-3xl mx-auto md:mt-[21px] mt-[10px] text-center">
                Useful and easy to follow posts and checklists for destinations,
                festivals, workplace, and social settings.
              </p>
            </>
          )}
          <form onSubmit={handleSearch}>
            <div className="py-[11px]  pl-[16px] pr-2 bg-white rounded-[7px] border border-[#D0D5DD] flex justify-between w-[100%] md:w-[600px] md:mt-12 mt-3 flex gap-[11px] ">
              <Image src={searchImg} alt="search" width={20} height={20} />
              <input
                type="text"
                name="search"
                placeholder="Type anything"
                value={Input}
                onChange={(e) => setInput(e.target.value)}
                className="bg-white outline-none focus:outline-none focus:ring-0 focus:border-transparent border-none w-full"
              />
              <button
                type="submit"
                className="cursor-pointer bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-[21px] py-[9px] rounded-[8px] text-sm whitespace-nowrap"
              >
                Search Now
              </button>
            </div>
          </form>
          {/* <input type="text" name="search" id="search"  onChange={(e) => { setSearch(e.target.value);setPage(1); }}  placeholder="Search"style={{ backgroundImage: "url('/assets/search.svg')", backgroundRepeat: "no-repeat", backgroundPosition: "12px center", backgroundSize: "18px", }} className="text-sm bg-white rounded-[7px] border border-[#D0D5DD] w-[285px] pr-[14.2px] pl-[41px] py-[9px]"/> */}
        </div>
        <div className={styles.blogSec}>
          <div
            className={`${styles.blog_container} pb-[50px]  mx-auto flex items-center justify-center  flex-wrap flex-col`}
          >
            <div
              className={`${styles.blogcards} mx-auto flex flex-wrap pb-[28px]`}
            >
              {!loading && hasSearched && posts.length === 0 ? (
                <p className="text-center text-gray-900 mt-[200px] semibold flex  mx-auto text-xl">
                  No results found for "{search}"
                </p>
              ) : (
                <>
                  {posts.map((post) => {
                    const image =
                      post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
                    const categories = post._embedded?.["wp:term"]?.[0] || [];
                    const date = formatDate(post.date);
                    const author = post._embedded?.author?.[0];
                    const authorImage =
                      author?._embedded?.["wp:featuredmedia"]?.[0]
                        ?.source_url || Avatar;
                    return (
                      <div
                        key={post.id}
                        className={`${styles.blog_card} flex flex-col justify-between bg-white shadow-lg rounded-[21px] p-[21px] hover:shadow-2xl `}
                      >
                        <div className="flex flex-col justify-center items-center gap-[28px] ">
                          <Link href={`/blog/${post.slug}`} prefetch={true}>
                            {image ? (
                              <img
                                src={image}
                                width={298}
                                height={213}
                                alt={post.title.rendered}
                                className="rounded-[16px] overflow-hidden"
                              />
                            ) : (
                              <Image
                                src={imageDefault}
                                width={298}
                                height={213}
                                alt={post.title.rendered}
                                className="rounded-[16px] overflow-hidden"
                              />
                            )}
                          </Link>
                          <div className="flex flex-col gap-[10.6px]">
                            <div className="flex flex-wrap gap-2">
                              {categories.map((cat, index) => (
                                <span key={cat.id}>
                                  <Link
                                    href={`/blog/category/${cat.slug}`}
                                    className="text-[#0088FF] text-xs font-semibold leading-[21.3px] hover:underline"
                                  >
                                    {cat.name}
                                  </Link>
                                  {index < categories.length - 1 && (
                                    <span className="text-[#0088FF] text-xs font-semibold leading-[21.3px] ">
                                      ,
                                    </span>
                                  )}
                                </span>
                              ))}
                            </div>
                            <Link
                              href={`/blog/${post.slug}`}
                              prefetch={true}
                              className="group  flex justify-between gap-[14px] hover:underline"
                            >
                              <h2
                                className="text-[21.33px] text-gray-900 font-semibold tracking-normal leading-[28.4px]"
                                dangerouslySetInnerHTML={{
                                  __html: post.title.rendered,
                                }}
                              />
                              <Image
                                src={right_arrow}
                                height={21}
                                width={21}
                                alt="arrow"
                                className="transition-transform duration-400 ease-in-out group-hover:rotate-45"
                              ></Image>
                            </Link>
                            <p
                              className="line-clamp-3 text-gray-500 text-sm font-regular leading-[21.3px]"
                              dangerouslySetInnerHTML={{
                                __html: post.excerpt.rendered,
                              }}
                            ></p>
                          </div>
                        </div>
                        <div
                          className={`${styles.authorbox} flex gap-[10px] items-center`}
                        >
                          <Image
                            src={authorImage}
                            width={35}
                            height={35}
                            alt="avtar"
                            className="rounded-[177px]"
                          ></Image>
                          <div className="flex flex-col">
                            <Link
                              href={`/blog/author/${post._embedded.author[0].slug}`}
                              className="text-gray-900  text-xs font-semibold hover:underline"
                            >
                              {post._embedded.author[0].name}
                            </Link>
                            <span className="text-gray-500  text-xs font-regular">
                              {" "}
                              {date}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </>
              )}
            </div>
            {page < totalPagesState && (
              <div className={`${styles.loadMore_btn} flex justify-center `}>
                <button
                  onClick={loadMore}
                  disabled={loading}
                  className="flex items-center text-sm gap-2 font-medium px-5 py-2 bg-[#ECF1FF] text-[#0088FF] border-[1px] border-solid border-[#C9D7FF] rounded cursor-pointer"
                >
                  <Image src={arrow_down} width={17} height={17} alt="" />
                  {loading ? "Loading..." : "Load More"}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
