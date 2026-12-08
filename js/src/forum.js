import app from 'flarum/forum/app';
/* Component integration; optional packages are resolved only when enabled. */
(() => {
  const {extend, override} = flarum.core.compat['common/extend'];
  const IndexPage = flarum.core.compat['forum/components/IndexPage'];
  const listItems = flarum.core.compat['common/helpers/listItems'];
  const Placeholder = flarum.core.compat['common/components/Placeholder'];
  const ItemList = flarum.core.compat['common/utils/ItemList'];
  const Separator = flarum.core.compat['common/components/Separator'];
  const title = text => m('header.AlkPageHeading', m('h1', text));
  const translate = key => app.translator.trans(key);
  const topWidgets = () => {
    const Widget = flarum.core.compat['extensions/fof-forum-widgets-core/forum/components/TopWidgetSection'];
    return Widget && app.widgets?.get('top').length ? m(Widget) : null;
  };
  const shell = (sidebar, content) => m('.container.AlkContainer', [
    topWidgets(), m('.sideNavContainer.AlkLayout', [sidebar, content]),
  ]);
  const nav = items => m('nav.IndexPage-nav.sideNav.AlkSidebar',
    {'aria-label': translate('flurent-darkness.forum.navigation')}, m('ul', listItems(items.toArray())));
  const Component = flarum.core.compat['common/Component'];
  const icon = flarum.core.compat['common/helpers/icon'];
  class PageSubHeader extends Component {
    view() {
      return m('header.Hero.AlkPageSubHeader', m('.container',
        m('h1.Hero-title', [this.attrs.logo ? m('img.AlkBrandLogo', {src: this.attrs.logo, alt: '', width: 36, height: 36}) : icon(this.attrs.icon), m('span', this.attrs.label)])));
    }
  }

  app.initializers.add('alk-astraverse/flurent-darkness', () => {
    // Mark only the native pane's list. Index pagination remains untouched.
    const Pane = flarum.core.compat['forum/components/DiscussionListPane'];
    const DiscussionList = flarum.core.compat['forum/components/DiscussionList'];
    const Button = flarum.core.compat['common/components/Button'];
    const Navigation = flarum.core.compat['common/components/Navigation'];
    if (flarum.extensions['foskym-pagination']) override(Navigation.prototype, 'getPaneButton', () => null);
    const patchedToolbars = new WeakSet();
    extend(Pane.prototype, 'view', function (vnode) {
      const list = vnode?.children?.find(child => child?.tag === DiscussionList);
      if (list) list.attrs.alkPane = true;
    });
    extend(DiscussionList.prototype, 'view', function (vnode) {
      if (!this.attrs.alkPane || !vnode?.children) return;
      const toolbar = vnode.children.find(child => typeof child?.tag === 'function' && child.tag.prototype.buttonFirst);
      if (!toolbar) return;
      toolbar.attrs.alkPaneTop = true;
      if (patchedToolbars.has(toolbar.tag)) return;
      patchedToolbars.add(toolbar.tag);
      extend(toolbar.tag.prototype, 'view', function (tree) {
        if (!this.attrs.alkPaneTop) return;
        const pinned = app.pane.pinned;
        const label = translate(pinned ? 'flurent-darkness.forum.unpin' : 'flurent-darkness.forum.pin');
        tree.children[0].children.unshift(m('li', m(Button, {
          className: 'Button Button--icon AlkPanePin' + (pinned ? ' active' : ''),
          icon: 'fas fa-thumbtack', title: label, 'aria-label': label,
          'aria-pressed': String(pinned),
          onclick: () => { app.pane.togglePinned(); m.redraw(); },
        })));
      });
    });
    // Categories prunes individual tags on its own pages. Restore visible models only.
    extend(IndexPage.prototype, 'navItems', function (items) {
      const tags = (app.store.models.tags ? app.store.all('tags') : []).filter(tag => tag.position() !== null && !tag.isChild());
      const TagLink = flarum.core.compat['tags/components/TagLinkButton'];
      if (TagLink) {
        if (!items.has('separator')) items.add('separator', m(Separator), -12);
        tags.sort((a,b) => a.position()-b.position()).forEach(tag => {
          if (!items.has('tag'+tag.id())) items.add('tag'+tag.id(), m(TagLink,
            {model:tag, params:app.search.stickyParams()}, tag.name()), -14);
        });
      }
    });
    const sharedNav = () => IndexPage.prototype.navItems.call(IndexPage.prototype);
    const secondaryTitles = {
      following: 'flarum-subscriptions.forum.index.following_link',
      byobuPrivate: 'fof-byobu.forum.hero.title',
      fof_user_directory: 'fof-user-directory.forum.hero.title',
    };
    override(IndexPage.prototype, 'hero', function (original) {
      const route=app.current.get('routeName');
      return route==='tags' ? null : original();
    });

    const polls=flarum.extensions['fof-polls']?.components;
    if(polls?.AbstractPollPage && polls?.AbstractPollGroupsPage) {
      for (const Page of [polls.PollsShowcasePage, polls.AbstractPollGroupsPage]) {
        extend(Page.prototype, 'sidebarItems', function (items) {
          const home = IndexPage.prototype.sidebarItems.call(IndexPage.prototype);
          items.add('newDiscussion', home.get('newDiscussion'), 110);
        });
      }
      for(const Base of [polls.AbstractPollPage,polls.AbstractPollGroupsPage]) {
        override(Base.prototype,'navItems',sharedNav);
        override(Base.prototype,'pageContent',function () {
          const items=new ItemList();
          items.add('main',shell(this.sidebar(),this.content()),100);
          return items;
        });
        extend(Base.prototype,'contentItems',function(items) {
          if (m.route.get()?.split('?')[0] === '/polls') return;
          const groups=this instanceof polls.AbstractPollGroupsPage;
          items.add('alk-heading',title(translate(groups?'fof-polls.forum.poll_groups.list_page.title':'fof-polls.forum.polls_page.title')),200);
        });
      }
      // Keep composer/manager/view components and their permissions intact.
      for(const Page of [polls.ComposePollPage,polls.ComposePollGroupPage,polls.PollsPage]) {
        if(!Page) continue;
        extend(Page.prototype,'view',function(vnode) {
          if(!vnode?.children || typeof vnode.tag!=='string') return;
          const hero=vnode.children[0],container=vnode.children[1];
          if(!container?.children?.[0]?.children) return;
          const layout=container.children[0];
          const panel=layout.children.find(v=>v?.attrs?.className?.includes('sideNavOffset'));
          if(!panel) return;
          if(hero) panel.children.unshift(m('.AlkCompactHero',hero));
          vnode.children=[container];
        });
      }
    }

    const Tags=app.routes.tags?.component;
    if(Tags) {
      override(Tags.prototype,'pageContent',function(){
        const items=new ItemList();items.add('main',shell(this.sidebar(),this.content()),100);return items;
      });
      extend(Tags.prototype,'contentItems',items=>items.add('alk-heading',title(translate('flarum-tags.forum.all_tags.meta_title_text')),200));
    }
    const cat=flarum.extensions['askvortsov-categories']?.default;
    if(cat) {
      override(cat['components/CategoriesPage'].prototype,'pageItems',function(){
        const items=new ItemList();
        const contents=this.containerItems();
        const sidebar=nav(IndexPage.prototype.sidebarItems.call(IndexPage.prototype));
        const panel=contents.get('categoriesList');
        panel.children.unshift(title(translate('askvortsov-categories.forum.all_categories.meta_title_text')));
        items.add('main',shell(sidebar,panel),100);return items;
      });
      extend(cat['components/Category'].prototype,'categoryItems',function(items){
        const link=items.get('link');
        if(link)link.attrs.style={'--alk-category-color':this.tag.color()};
      });
    }
    const Directory=flarum.extensions['fof-user-directory']?.UserDirectoryPage;
    if(Directory) extend(Directory.prototype,'view',function(vnode){
      const container=vnode.children[1];
      const panel=container?.children?.[0]?.children?.[1];
      if(container)container.children.unshift(topWidgets());
    });
    const Badges=app.routes.badges?.component;
    if(Badges) extend(Badges.prototype,'view',function(vnode){
      const panel=vnode.children?.[1]?.children?.[0]?.children?.[1];
      vnode.children?.[1]?.children?.unshift(topWidgets());
      if(!panel || this.loading)return;
      const categories=app.store.all('badgeCategories').sort((a,b)=>a.order()-b.order());
      const sections=panel.children[2];
      if(Array.isArray(sections)) sections.forEach((section,i)=>{
        if(section && categories[i] && !categories[i].badges().length)
          section.children=[m('h3',categories[i].name()),m(Placeholder,{text:translate('flurent-darkness.forum.no_badges')})];
      });
    });
    // Static HTML pages retain their contents; reuse navigation without cloning DOM.
    const Page=app.routes.page?.component;
    if(Page) override(Page.prototype,'view',function(original){
      if(!this.page)return original();
      return m('.Pages',shell(nav(IndexPage.prototype.sidebarItems.call(IndexPage.prototype)),
        m('.sideNavOffset.AlkDocumentPanel',[title(this.page.title()),m('.Post-body',this.content())])));
    });
    // Exact route allowlist: do not affect tags, profiles or discussions.
    const pageHeaders = {
      index: '/', fof_user_directory: '/users', byobuPrivate: '/private',
      following: '/following', 'fof.polls.showcase': '/polls', badges: '/badges',
      categories: '/categories',
    };
    const removePageHeading = vnode => {
      if (!vnode || typeof vnode !== 'object') return;
      if (Array.isArray(vnode)) { vnode.forEach(removePageHeading); return; }
      if (!Array.isArray(vnode.children)) return;
      vnode.children = vnode.children.filter(child => {
        const cls = child?.attrs?.className || '';
        return !/\b(?:AlkPageHeading|BadgeOverviewTitle)\b/.test(cls);
      });
      vnode.children.forEach(removePageHeading);
    };
    for (const Page of new Set(Object.keys(pageHeaders).map(name => app.routes[name]?.component).filter(Boolean))) {
      extend(Page.prototype, 'view', function (vnode) {
        const path = m.route.get()?.split('?')[0];
        const routeName = Object.keys(pageHeaders).find(name => app.routes[name] && app.route(name).replace(app.forum.attribute('baseUrl'), '') === path);
        if (!routeName) return;
        const index = routeName === 'index';
        if (!path || !Array.isArray(vnode?.children) || vnode.attrs?.['data-alk-subheader']) return;
        const item = IndexPage.prototype.navItems.call(IndexPage.prototype).toArray()
          .find(item => item?.attrs?.href?.split('?')[0] === app.route(routeName));
        const fallback = {
          '/following': ['fas fa-star', 'flarum-subscriptions.forum.index.following_link'],
          '/users': ['far fa-address-book', 'fof-user-directory.forum.page.nav'],
          '/private': [app.forum.attribute('byobu.icon-badge'), 'fof-byobu.forum.nav.nav_item'],
        }[path];
        if (!item && !fallback) return;
        // Each audited root places its previous hero before the main container.
        if (routeName !== 'fof.polls.showcase' && routeName !== 'categories') vnode.children[0] = null;
        removePageHeading(vnode);
        vnode.children.unshift(m(PageSubHeader, {
          icon: item?.attrs.icon || fallback?.[0],
          label: index ? app.forum.attribute('title') : item?.children || translate(fallback[1]),
          logo: index ? app.forum.attribute('logoUrl') || app.forum.attribute('faviconUrl') : null,
        }));
        vnode.attrs = {...vnode.attrs, 'data-alk-subheader': 'true', 'data-alk-index': index ? 'true' : undefined};
      });
    }
  }, -1000);
})();
