declare module '~blog/default/blog-post-list-prop-default.json' {
  import type {BlogSidebarItem} from '@docusaurus/plugin-content-blog';

  const blogSidebar: {
    title: string;
    items: BlogSidebarItem[];
  };

  export default blogSidebar;
}
