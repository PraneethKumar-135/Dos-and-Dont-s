import Image from "next/image";
import Link from "next/link";
import styles from "@/(routes)/blog/blog.module.css";
import NewsletterForm from "@/components/NewsLetter";
import Avatar from "../../../public/assets/default-avatar.svg";
import source_url from "../../../public/assets/Blog-Default-Thumbnail.png";

export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "long",
    day: "2-digit",
    year: "numeric",
  });
}

export default async function BlogDetail({ post }) {
  const WP = process.env.NEXT_PUBLIC_WORDPRESS_BLOGS;
  const [postsRes, catRes] = await Promise.all([
    fetch(`${WP}/posts?_embed&per_page=5`, { cache: "no-store" }),
    fetch(`${WP}/categories?per_page=10`, { cache: "no-store" }),
  ]);

  const posts = await postsRes.json();
  const categories = await catRes.json();

  const image = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

  const categoriesPost = post._embedded?.["wp:term"]?.[0] || [];
  const date = formatDate(post.date);

  const author = post._embedded?.author?.[0];
  const authorImage =
    author?._embedded?.["wp:featuredmedia"]?.[0]?.source_url || Avatar;

  function addIdsToH2(html) {
    let index = 0;
    return html.replace(/<h2([^>]*)>(.*?)<\/h2>/gi, (_, attrs, content) => {
      const text = content.replace(/<[^>]+>/g, "").trim();
      const slug = text
        .toLowerCase()
        .replace(/[^\w]+/g, "-")
        .replace(/(^-|-$)/g, "");
      index++;
      return `<h2 id="${slug}-${index}" ${attrs}>${content}</h2>`;
    });
  }

  function decodeHTML(str = "") {
    return str
      .replace(/&amp;/g, "&")
      .replace(/&#038;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#039;/g, "'")
      .replace(/&#8217;/g, "'")
      .replace(/&#8220;/g, '"')
      .replace(/&#8221;/g, '"');
  }

  function extractH2WithIds(html) {
    const matches = [
      ...html.matchAll(/<h2[^>]*id="([^"]+)"[^>]*>(.*?)<\/h2>/gi),
    ];

    return matches.map((m) => {
      let cleanTitle = m[2].replace(/<[^>]+>/g, "").trim();
      cleanTitle = decodeHTML(cleanTitle);

      return {
        id: m[1],
        title: cleanTitle,
      };
    });
  }

  const contentWithIds = addIdsToH2(post.content.rendered);
  const toc = extractH2WithIds(contentWithIds);

  return (
    <section>
      <div className={`${styles.detailCont} mx-auto`}>
        <div className={`${styles.blogdetail}`}>
          <div className={`${styles.detailContL}`}>
            <div className="flex gap-2 flex-wrap">
              {categoriesPost.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/blog/category/${cat.slug}`}
                  className="bg-blue-600  text-white px-[11px] py-[5px] rounded-[14.2px] text-[14px] font-semibold leading-[20px]"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
            <h1
              className="font-semibold mt-4 text-[#181A2A] leading-[40px]"
              dangerouslySetInnerHTML={{ __html: post.title.rendered }}
            />
            <div className={`${styles.authordetail} flex gap-6 items-center`}>
              <div className="flex gap-[4px] items-center">
                <Image
                  src={authorImage}
                  width={28}
                  height={28}
                  alt="avtar"
                  className="rounded-[177px]"
                ></Image>
                <Link
                  href={`/blog/author/${post._embedded.author[0].slug}`}
                  className="text-sm text-[#696A75] font-semibold hover:underline"
                >
                  {post._embedded.author[0].name}
                </Link>
              </div>
              <p className="text-sm text-[#696A75]">{date}</p>
            </div>
            <div
              className={`${styles.blogImg} w-full  rounded-[12px] overflow-hidden`}
            >
              {image ? (
                <img src={image} width={800} height={462} alt="" />
              ) : (
                <Image src={source_url} width={800} height={462} alt="" />
              )}
            </div>
            <div className="mt-[32px]">
              <div
                className={`Blog_sec ${styles.Blog_sec} [&_h2]:scroll-mt-[120px]`}
                dangerouslySetInnerHTML={{ __html: contentWithIds }}
              ></div>
            </div>
          </div>
          <div className={`${styles.detailContR} relative`}>
            <div className="lg:sticky lg:top-[120px]">
              <div
                className={`${styles.toc} border-solid border-[1px] border-[#2E5DF3] rounded-[16px]`}
              >
                <h3 className=" text-black font-semibold ">
                  Table of contents
                </h3>
                <ul className="mt-6 flex gap-[12px] flex-col">
                  {toc.map((item, index) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="text-[13.3px] text-black font-semibold"
                      >
                        {" "}
                        <span className="mr-1">{index + 1}.</span> {item.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-[29px] pb-[29.5px] border-b-solid border-b-[1px] border-b-[#E4E4E4]">
                <h3 className="text-[14.5px] leading-[16.31px] text-black font-bold">
                  Explore Categories
                </h3>
                <div className="pt-[20.3px]  flex gap-x-[24.3px] gap-y-[11.6px] flex-wrap">
                  {categories.map((cat) => (
                    <Link
                      href={`/blog/category/${cat.slug}`}
                      key={cat.id}
                      className="flex px-[6px] py-[5.5px] items-center bg-[#2D5CF3] rounded-[2.9px] gap-[10px]"
                    >
                      <p className="text-white text-[10.92px] leading-[15.29px]">
                        {" "}
                        {cat.name}
                      </p>
                      <span className="text-[9.47px] text-semibold text-[#616162] bg-white rounded-[2.9px] py-[3px] px-[5.8px] leading-[11.36px]">
                        {" "}
                        {cat.count}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="mt-[29px]">
                <h3 className="text-[14.5px] leading-[16.31px] text-black font-bold">
                  Featured Posts
                </h3>
                {posts.slice(0, 5).map((post) => {
                  const image =
                    post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
                  return (
                    <div
                      key={post.id}
                      className={`${styles.blogL} border-b-solid border-b-[1px] border-b-[#E4E4E4] flex gap-[10px] w-[100%]`}
                    >
                      <div className="h-[64px] w-[64px] rounded-[5.8px] overflow-hidden">
                        {image ? (
                          <img src={image} width={800} height={462} alt="" />
                        ) : (
                          <Image
                            src={source_url}
                            width={800}
                            height={462}
                            alt=""
                          />
                        )}
                      </div>
                      <div className="flex items-start gap-[5.8px] flex-col flex-wrap w-[80%]">
                        <div className="flex gap-[5.8px] flex-wrap">
                          <Link
                            href={`/blog/author/${post._embedded.author[0].slug}`}
                            className="text-[10.19px] font-semibold leading-[12.23px] text-black hover:underline"
                          >
                            <span className="text-[#2B56D6]">by </span>
                            {post._embedded.author[0].name}
                          </Link>
                          <p className="relative pl-[5px] text-[10.19px] font-semibold leading-[12.23px] text-[#2B56D6] before:content-['•'] before:absolute before:left-0 before:top-0 before:text-[#D2D2D2]">
                            {date}
                          </p>
                        </div>
                        <Link href={`/blog/${post.slug}`}>
                          {" "}
                          <h4 className="text-[13.11px] hover:underline font-semibold leading-[17.04px] text-black">
                            {post.title.rendered}
                          </h4>
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div
                className={`${styles.joinUs} bg-[#2E5DF3] flex flex-col gap-[8.7px] rounded-[16px]`}
              >
                <h3 className="text-[17.48px] font-bold text-white leading-[19.5px]">
                  Join Us and Let’s Explore Together
                </h3>
                <p className="text-[11.65px] text-white leading-[16.3px]">
                  Subscribe to our newsletter and be the first to access
                  exclusive content and expert insights.
                </p>
                <NewsletterForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
