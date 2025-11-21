import React from "react";
import "./Blog.css";

// Blog Images
import blog1 from "../assets/post_1.jpg";
import blog2 from "../assets/post_2.jpg";
import blog3 from "../assets/post_3.jpg";
import blog4 from "../assets/post_4.jpg";
import blog5 from "../assets/post_5.jpg";

// Recent Posts
import post1 from "../assets/post_1.jpg";
import post2 from "../assets/post_2.jpg";
import post3 from "../assets/post_3.jpg";
import post4 from "../assets/post_4.jpg";

// Instagram
import insta6 from "../assets/post_6.jpg";
import insta7 from "../assets/post_7.jpg";
import insta8 from "../assets/post_8.jpg";
import insta9 from "../assets/post_9.jpg";

const blogImages = [blog1, blog2, blog3, blog4, blog5];
const postImages = [post1, post2, post3, post4];
const instaImages = [insta6, insta7, insta8, insta9];

const Blog = () => {
  return (
    <>
      {/* HERO AREA */}
      <div className="hero-area">
        <div className="hero-caption">
          <h2>Blog</h2>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li>
                <a href="/">Home</a>
              </li>
              <li>Blog</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* BLOG AREA */}
      <section className="blog_area">
        <div className="blog_container">
          <div className="blog_row">
            {/* LEFT CONTENT */}
            <div className="blog_left">
              {blogImages.map((src, index) => (
                <article className="blog_item" key={index}>
                  <div className="blog_item_img">
                    <img src={src} alt={`Blog Post ${index}`} />
                    <div className="blog_item_date">
                      <h3>15</h3>
                      <p>Jan</p>
                    </div>
                  </div>

                  <div className="blog_details">
                    <h2>Google inks pact for new 35-storey office</h2>
                    <p>
                      Dominion stars lights dominion divide years for fourth have
                      don't stars. Earth it first without heaven in place seed it
                      second morning saying.
                    </p>

                    <ul className="blog-info-link">
                      <li>
                        <a href="#"><i className="fa fa-user" /> Travel, Lifestyle</a>
                      </li>
                      <li>
                        <a href="#"><i className="fa fa-comments" /> 03 Comments</a>
                      </li>
                    </ul>
                  </div>
                </article>
              ))}

              {/* PAGINATION */}
              <nav className="blog-pagination">
                <ul className="pagination">
                  <li><a href="#">«</a></li>
                  <li><a href="#">1</a></li>
                  <li className="active"><a href="#">2</a></li>
                  <li><a href="#">»</a></li>
                </ul>
              </nav>
            </div>

            {/* RIGHT SIDEBAR */}
            <div className="blog_right">
              
              {/* SEARCH */}
              <aside className="single_sidebar_widget search_widget">
                <h4 className="widget_title">Search</h4>
                <form>
                  <input type="text" placeholder="Search Keyword..." />
                  <button>Search</button>
                </form>
              </aside>

              {/* CATEGORY */}
              <aside className="single_sidebar_widget post_category_widget">
                <h4 className="widget_title">Category</h4>
                <ul className="cat-list">
                  {[
                    { name: "Restaurant food", count: 37 },
                    { name: "Travel news", count: 10 },
                    { name: "Modern technology", count: 3 },
                    { name: "Product", count: 11 },
                    { name: "Inspiration", count: 21 },
                    { name: "Health Care", count: 9 },
                  ].map((cat, i) => (
                    <li key={i}>
                      <a>{cat.name} ({cat.count})</a>
                    </li>
                  ))}
                </ul>
              </aside>

              {/* RECENT POSTS */}
              <aside className="single_sidebar_widget popular_post_widget">
                <h3 className="widget_title">Recent Posts</h3>

                {postImages.map((src, index) => (
                  <div className="post_item" key={index}>
                    <img src={src} alt={`post-${index}`} />
                    <div className="post_text">
                      <h4>
                        {[
                          "From life was you fish...",
                          "The Amazing Hubble",
                          "Astronomy Or Astrology",
                          "Asteroids telescope",
                        ][index]}
                      </h4>
                      <p>
                        {[
                          "January 12, 2019",
                          "02 Hours ago",
                          "03 Hours ago",
                          "01 Hours ago",
                        ][index]}
                      </p>
                    </div>
                  </div>
                ))}
              </aside>

              {/* TAG CLOUD */}
              <aside className="single_sidebar_widget tag_cloud_widget">
                <h4 className="widget_title">Tag Clouds</h4>
                <ul className="tags">
                  {[
                    "project",
                    "love",
                    "technology",
                    "travel",
                    "restaurant",
                    "life style",
                    "design",
                    "illustration",
                  ].map((tag, i) => (
                    <li key={i}><a>{tag}</a></li>
                  ))}
                </ul>
              </aside>

              {/* INSTAGRAM */}
              <aside className="single_sidebar_widget instagram_feeds">
                <h4 className="widget_title">Instagram Feeds</h4>
                <div className="insta-grid">
                  {instaImages.map((src, i) => (
                    <img key={i} src={src} alt="insta" />
                  ))}
                </div>
              </aside>

              {/* NEWSLETTER */}
              <aside className="single_sidebar_widget newsletter_widget">
                <h4 className="widget_title">Newsletter</h4>
                <form>
                  <input type="email" placeholder="Enter email" required />
                  <button type="submit">Subscribe</button>
                </form>
              </aside>

            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
