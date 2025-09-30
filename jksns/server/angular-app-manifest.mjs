
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 0,
    "route": "/"
  },
  {
    "renderMode": 0,
    "route": "/login"
  },
  {
    "renderMode": 0,
    "route": "/register"
  },
  {
    "renderMode": 0,
    "route": "/forgot-password"
  },
  {
    "renderMode": 0,
    "route": "/reset-password/*"
  },
  {
    "renderMode": 0,
    "route": "/verify-account"
  },
  {
    "renderMode": 0,
    "route": "/verified-email/*"
  },
  {
    "renderMode": 0,
    "route": "/driver"
  },
  {
    "renderMode": 0,
    "route": "/driver/dashboard"
  },
  {
    "renderMode": 0,
    "route": "/driver/trip/*"
  },
  {
    "renderMode": 0,
    "route": "/driver/profile"
  },
  {
    "renderMode": 0,
    "route": "/driver/profile-detail"
  },
  {
    "renderMode": 0,
    "route": "/driver/change-password"
  },
  {
    "renderMode": 0,
    "route": "/driver/notification"
  },
  {
    "renderMode": 0,
    "route": "/home"
  },
  {
    "renderMode": 0,
    "route": "/profile"
  },
  {
    "renderMode": 0,
    "route": "/profile-detail"
  },
  {
    "renderMode": 0,
    "route": "/change-password"
  },
  {
    "renderMode": 0,
    "route": "/notification"
  },
  {
    "renderMode": 0,
    "route": "/booking-calendar"
  },
  {
    "renderMode": 0,
    "route": "/booking-list"
  },
  {
    "renderMode": 0,
    "route": "/booking-form"
  },
  {
    "renderMode": 0,
    "route": "/booking-detail/*"
  },
  {
    "renderMode": 0,
    "route": "/review"
  },
  {
    "renderMode": 0,
    "redirectTo": "/home",
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 32705, hash: 'b7e0c8d6b781d027a17568c372bc8c23a60a8570ed89028bd9a88749ce8cbd40', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 17130, hash: 'ca5265ca648304acd0778140e1ce989ab25bb2c5bdb96fe552868bda2e0bdd87', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'styles-CS2JQ4O3.css': {size: 55042, hash: 'Oi38YZBqdwQ', text: () => import('./assets-chunks/styles-CS2JQ4O3_css.mjs').then(m => m.default)}
  },
};
