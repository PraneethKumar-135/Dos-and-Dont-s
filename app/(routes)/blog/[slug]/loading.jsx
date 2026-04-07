import styles from "@/(routes)/blog/blog.module.css";

export default function BlogDetailSkeleton() {
  return (
    <section className="animate-pulse">
      <div className={`${styles.detailCont} mx-auto`}>
        <div className={`${styles.blogdetail}`}>
          {/* LEFT */}
          <div className={`${styles.detailContL}`}>
            {/* categories */}
            <div className="flex gap-2 flex-wrap">
              <div className="h-6 w-20 bg-gray-200 rounded-full"></div>
              <div className="h-6 w-24 bg-gray-200 rounded-full"></div>
              <div className="h-6 w-16 bg-gray-200 rounded-full"></div>
            </div>

            {/* title */}
            <div className="h-10 bg-gray-200 rounded mt-4 w-3/4"></div>

            {/* author */}
            <div className="flex gap-4 items-center mt-4">
              <div className="w-7 h-7 rounded-full bg-gray-200"></div>
              <div className="h-4 w-32 bg-gray-200 rounded"></div>
              <div className="h-4 w-24 bg-gray-200 rounded"></div>
            </div>

            {/* image */}
            <div className="w-full h-[400px] bg-gray-200 rounded-xl mt-6"></div>

            {/* content lines */}
            <div className="mt-8 space-y-3">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              <div className="h-4 bg-gray-200 rounded w-4/6"></div>
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className={`${styles.detailContR} relative`}>
            <div className="lg:sticky lg:top-[120px]">
              {/* toc */}
              <div className="border-none rounded-2xl p-5">
                <div className="h-5 bg-gray-200 rounded w-40 mb-4"></div>
                <div className="space-y-3">
                  <div className="h-3 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                  <div className="h-3 bg-gray-200 rounded w-4/6"></div>
                </div>
              </div>

              {/* categories */}
              <div className="mt-6">
                <div className="h-5 bg-gray-200 rounded w-32 mb-4"></div>
                <div className="flex flex-wrap gap-2">
                  <div className="h-6 w-20 bg-gray-200 rounded"></div>
                  <div className="h-6 w-16 bg-gray-200 rounded"></div>
                  <div className="h-6 w-24 bg-gray-200 rounded"></div>
                </div>
              </div>

              {/* featured */}
              <div className="mt-6 space-y-3">
                <div className="h-5 bg-gray-200 rounded w-40 mb-2"></div>

                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-16 h-16 bg-gray-200 rounded"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* newsletter */}
              <div className="mt-6 bg-gray-200 rounded-2xl h-[140px]"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
