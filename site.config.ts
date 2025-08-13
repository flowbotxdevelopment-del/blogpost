import { siteConfig } from './lib/site-config'

export default siteConfig({
  // the site's root Notion page (required)
  rootNotionPageId: '24356fc68e948042a564cb292a878e56',

  // if you want to restrict pages to a single notion workspace (optional)
  // (this should be a Notion ID; see the docs for how to extract this)
  rootNotionSpaceId: null,

  // basic site info (required)
  name: 'flowbotx.ai',
  domain: 'blog.flowbotx.ai',
  author: 'flowbotx',

  // open graph metadata (optional)
  description: 'Flowbotx.ai is a platform to automate your business using for Business Process automation',

  // social usernames (optional)
  twitter: 'flowbotx',
  instagram: 'flowbotx',
  // github: 'transitive-bullshit',
  linkedin: 'flowbotx-ai',
  // mastodon: '#', // optional mastodon profile URL, provides link verification
  // newsletter: '#', // optional newsletter URL
  youtube: 'channel/UCF_shsCndqzulG4bac9uBfQ', // optional youtube channel name or `channel/UCGbXXXXXXXXXXXXXXXXXXXXXX`

  // default notion icon and cover images for site-wide consistency (optional)
  // page-specific values will override these site-wide defaults
  defaultPageIcon: null,
  defaultPageCover: null,
  defaultPageCoverPosition: 0.5,

  // whether or not to enable support for LQIP preview images (optional)
  isPreviewImageSupportEnabled: true,

  // whether or not redis is enabled for caching generated preview images (optional)
  // NOTE: if you enable redis, you need to set the `REDIS_HOST` and `REDIS_PASSWORD`
  // environment variables. see the readme for more info
  isRedisEnabled: false,

  // map of notion page IDs to URL paths (optional)
  // any pages defined here will override their default URL paths
  // example:
  //
  // pageUrlOverrides: {
  //   '/foo': '067dd719a912471ea9a3ac10710e7fdf',
  //   '/bar': '0be6efce9daf42688f65c76b89f8eb27'
  // }
  pageUrlOverrides: null,

  // whether to use the default notion navigation style or a custom one with links to
  // important pages. To use `navigationLinks`, set `navigationStyle` to `custom`.
  
  navigationStyle: 'custom',
  navigationLinks: [
    
   // {
     //  title: 'Templates',
  //     pageId: 'bcd3c7dd643648e69cafc86373746188'
   //  },
    {
      title: 'Blogs',
      pageId: '24356fc68e94802eb2c8db083a2dcaaa'
    }
  ]
})
