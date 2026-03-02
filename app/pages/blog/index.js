import Link from 'next/link';
import Image from 'next/image';

const posts = [
  {
    id: 1,
    title: '10 Tips for Beginners Starting Their Fitness Journey',
    excerpt: 'Starting your fitness journey can be overwhelming. Here are 10 essential tips to help you get started on the right foot.',
    author: 'John Smith',
    date: '2024-01-15',
    category: 'Beginners',
    image: '/images/blog/beginner-tips.jpg',
    readTime: '5 min read',
  },
  {
    id: 2,
    title: 'The Benefits of High-Intensity Interval Training',
    excerpt: 'Discover why HIIT workouts are so effective for burning fat and building endurance in less time.',
    author: 'Sarah Johnson',
    date: '2024-01-10',
    category: 'Workouts',
    image: '/images/blog/hiit-benefits.jpg',
    readTime: '4 min read',
  },
  // Add more blog posts...
];

export default function Blog() {
  return (
    <div className="blog-page">
      <div className="page-header">
        <h1>Fitness Blog</h1>
        <p>Tips, advice, and insights from our experts</p>
      </div>

      <div className="blog-grid">
        {posts.map((post) => (
          <Link href={`/blog/${post.id}`} key={post.id}>
            <div className="blog-card">
              <div className="blog-image">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={400}
                  height={250}
                />
                <span className="blog-category">{post.category}</span>
              </div>
              <div className="blog-content">
                <h3>{post.title}</h3>
                <p className="blog-excerpt">{post.excerpt}</p>
                <div className="blog-meta">
                  <span className="blog-author">By {post.author}</span>
                  <span className="blog-date">{post.date}</span>
                  <span className="blog-read-time">{post.readTime}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}