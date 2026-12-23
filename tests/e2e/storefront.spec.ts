import {expect,test} from '@playwright/test';

const localizedHeadings=[
  ['en','From soil to gold.','One flower. Three crimson threads.','Three expressions. One origin.'],
  ['es','De la tierra al oro.','Una flor. Tres hebras carmesí.','Tres expresiones. Un solo origen.'],
  ['tr','Topraktan altına.','Bir çiçek. Üç kızıl tel.','Üç sunum. Tek köken.'],
  ['de','Von der Erde zum Gold.','Eine Blüte. Drei karmesinrote Fäden.','Drei Ausführungen. Ein Ursprung.'],
  ['fr','De la terre à l’or.','Une fleur. Trois filaments cramoisis.','Trois présentations. Une origine.'],
  ['it','Dalla terra all’oro.','Un fiore. Tre fili cremisi.','Tre proposte. Un’origine.'],
] as const;

for(const [locale,heading,originTitle,collectionTitle] of localizedHeadings){
  test(`${locale} home route renders its localized heading`,async({page})=>{
    await page.goto(`/${locale}`);
    await expect(page.getByRole('heading',{level:1,name:heading})).toBeVisible();
    await expect(page.getByRole('heading',{level:2,name:collectionTitle})).toBeVisible();
    await expect(page.getByRole('heading',{level:2,name:originTitle})).toBeVisible();
  });
}

test('hero presents product-story highlights with accessible navigation',async({page})=>{
  await page.goto('/en');
  await expect(page.getByRole('navigation',{name:'Main navigation'})).toBeVisible();
  await expect(page.locator('.hero-facts .hero-fact')).toHaveCount(3);
  await expect(page.locator('.hero-facts').getByText('Three crimson stigmas',{exact:true})).toBeVisible();
});

test('each collection item has its own four-photo gallery',async({page})=>{
  await page.goto('/en/shop');
  const productCards=page.locator('.commerce-product-card');
  await expect(productCards).toHaveCount(3);
  const gallery=productCards.first().locator('.collection-gallery');
  await expect(gallery.locator('.collection-gallery-feature img')).toBeVisible();
  await expect(gallery.locator('.collection-gallery-thumbnail')).toHaveCount(3);
  const initialImages=await gallery.locator('img').evaluateAll(images=>images.map(image=>image.getAttribute('src')));
  expect(new Set(initialImages).size).toBe(4);
  const firstImage=await gallery.locator('.collection-gallery-feature img').getAttribute('src');
  await gallery.getByRole('button',{name:/Select collection photo 2/}).click();
  await expect(gallery.locator('.collection-gallery-feature img')).not.toHaveAttribute('src',firstImage??'');
  await gallery.getByRole('button',{name:'Previous collection photo'}).click();
  await expect(gallery.locator('.collection-gallery-feature img')).toHaveAttribute('src',firstImage??'');
});

test('explore journey moves focus and viewport to the first story chapter',async({page})=>{
  await page.goto('/en');
  await page.getByRole('link',{name:/Explore the journey/}).click();
  await expect(page).toHaveURL(/#journey$/);
  await expect(page.locator('#journey')).toBeFocused();
  await expect.poll(()=>page.evaluate(()=>window.scrollY)).toBeGreaterThan(500);
});

test('keyboard users can skip to the main content',async({page})=>{
  await page.goto('/en');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/en#main$/);
});

test('mobile home remains readable without horizontal overflow',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto('/en');
  await expect(page.getByRole('heading',{level:1})).toBeVisible();
  const widths=await page.evaluate(()=>({
    viewport:document.documentElement.clientWidth,
    content:document.documentElement.scrollWidth,
  }));
  expect(widths.content).toBeLessThanOrEqual(widths.viewport);
});

test('mobile navigation exposes an accessible disclosure menu',async({page})=>{
  await page.setViewportSize({width:320,height:720});
  await page.goto('/en');
  const trigger=page.getByRole('button',{name:'Open navigation'});
  await expect(trigger).toHaveAttribute('aria-expanded','false');
  await trigger.click();
  await expect(page.getByRole('button',{name:'Close navigation'})).toHaveAttribute('aria-expanded','true');
  const navigation=page.getByRole('navigation',{name:'Main navigation'});
  await expect(navigation).toBeVisible();
  await expect(navigation.getByRole('link',{name:'Collection',exact:true})).toBeVisible();
});

test('mobile hero facts and navigation stay clear of hero copy',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.setViewportSize({width:390,height:844});
  await page.goto('/en');
  const layout=await page.evaluate(()=>{
    const header=document.querySelector('.header-inner')?.getBoundingClientRect();
    const facts=document.querySelector('.hero-facts')?.getBoundingClientRect();
    const copy=document.querySelector('.hero-copy')?.getBoundingClientRect();
    return {
      viewport:document.documentElement.clientWidth,
      pageWidth:document.documentElement.scrollWidth,
      headerWidth:header?.width??0,
      factsBottom:facts?.bottom??0,
      copyBottom:copy?.bottom??0,
    };
  });
  expect(layout.pageWidth).toBeLessThanOrEqual(layout.viewport);
  expect(layout.headerWidth).toBeGreaterThan(layout.viewport-40);
  const factsTop=await page.locator('.hero-facts').evaluate(element=>element.getBoundingClientRect().top);
  expect(factsTop).toBeGreaterThanOrEqual(layout.copyBottom);
});

test('hero action groups keep links separated on mobile',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.setViewportSize({width:390,height:844});
  await page.goto('/en');
  const labelSize=await page.locator('.hero.finale .eyebrow').evaluate(element=>getComputedStyle(element).fontSize);
  const titleTracking=await page.locator('.hero.finale h2').evaluate(element=>getComputedStyle(element).letterSpacing);
  expect(labelSize).toBe('12px');
  expect(['normal','0px']).toContain(titleTracking);
  const groups=await page.locator('.hero-actions').evaluateAll(elements=>
    elements.map(group=>[...group.children].map(element=>{
      const rect=element.getBoundingClientRect();
      return {top:rect.top,right:rect.right,bottom:rect.bottom,left:rect.left};
    })),
  );
  expect(groups).toHaveLength(2);
  for(const boxes of groups){
    expect(boxes).toHaveLength(2);
    const separatedVertically=boxes[1].top>=boxes[0].bottom||boxes[0].top>=boxes[1].bottom;
    const separatedHorizontally=boxes[1].left>=boxes[0].right||boxes[0].left>=boxes[1].right;
    expect(separatedVertically||separatedHorizontally).toBe(true);
  }
});

test('reduced motion keeps the story available without autoplay',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/en');
  await expect(page.getByRole('heading',{level:1})).toBeVisible();
  const playingVideos=await page.locator('video').evaluateAll(elements=>
    elements.filter(element=>element instanceof HTMLVideoElement&&!element.paused).length,
  );
  expect(playingVideos).toBe(0);
});

test('missing scene videos leave the poster visible',async({page})=>{
  await page.route('**/videos/*.mp4',route=>route.fulfill({status:404,body:''}));
  await page.goto('/en');
  await expect(page.locator('.chapter video[data-src="/media/videos/03-sprout-emergence.mp4"]')).toHaveCount(1);
  await expect(page.locator('.chapter .poster').first()).not.toHaveAttribute('src',/media\/images/);
  await expect(page.locator('.hero:not(.finale) .poster')).toBeVisible();
  await expect(page.locator('.finale .poster')).toHaveAttribute('src',/media%2Fimages/);
  await expect(page.getByRole('heading',{level:1})).toBeVisible();
});

test('cart contents persist across navigation and reload',async({page})=>{
  await page.goto('/en/shop');
  await page.getByRole('button',{name:/Add to bag/}).first().click();
  await page.goto('/en/cart');
  await expect(page.getByRole('link',{name:'Persian Saffron'})).toBeVisible();
  await page.reload();
  await expect(page.getByRole('link',{name:'Persian Saffron'})).toBeVisible();
});

test('adding an item opens the bag drawer and announces success',async({page})=>{
  await page.goto('/en/shop');
  await page.getByRole('button',{name:/Add to bag/}).first().click();
  await expect(page.getByRole('complementary',{name:'Bag'})).toHaveClass(/is-open/);
  await expect(page.getByRole('status')).toContainText('Added to bag');
  await expect(page.getByRole('link',{name:'Checkout'})).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.bag-drawer')).not.toHaveClass(/is-open/);
  await expect(page.locator('.bag-drawer')).toHaveAttribute('aria-hidden','true');
});

test('open bag locks the page while its item list scrolls independently',async({page})=>{
  await page.setViewportSize({width:390,height:520});
  await page.goto('/en/shop');
  await page.evaluate(()=>localStorage.setItem('rr-cart',JSON.stringify([{id:'saffron-1g',quantity:2},{id:'saffron-2g',quantity:2},{id:'saffron-3g',quantity:2}])));
  await page.reload();
  await page.evaluate(()=>window.scrollTo(0,500));
  await page.getByRole('button',{name:/Bag/}).click();
  const lockedAt=await page.evaluate(()=>window.scrollY);
  await page.mouse.wheel(0,700);
  await expect.poll(()=>page.evaluate(()=>window.scrollY)).toBe(lockedAt);
  const list=page.locator('.bag-lines');
  await list.hover();
  await page.mouse.wheel(0,500);
  await expect.poll(()=>list.evaluate(element=>element.scrollTop)).toBeGreaterThan(0);
});

test('wholesale enquiry confirms that demo submissions are not orders',async({page})=>{
  await page.route('**/api/inquiry',route=>route.fulfill({
    status:200,
    contentType:'application/json',
    body:JSON.stringify({message:'Demo only: validated locally; no order has been sent.'}),
  }));
  await page.goto('/en/wholesale');
  await page.getByLabel('Full name').fill('Test Customer');
  await page.getByLabel('Email').fill('test@example.com');
  await page.getByLabel('Delivery country').fill('Germany');
  await page.getByLabel('Business details and requested quantity').fill('Seeking a wholesale catalogue.');
  await page.getByRole('button',{name:/Request order confirmation/}).click();
  await expect(page.locator('form [role="status"]')).toHaveText('Demo only: validated locally; no order has been sent.');
});

test('network errors are reported accessibly on wholesale enquiries',async({page})=>{
  await page.route('**/api/inquiry',route=>route.abort());
  await page.goto('/en/wholesale');
  await page.getByLabel('Full name').fill('Test Customer');
  await page.getByLabel('Email').fill('test@example.com');
  await page.getByLabel('Delivery country').fill('Germany');
  await page.getByLabel('Business details and requested quantity').fill('Seeking a wholesale catalogue.');
  await page.getByRole('button',{name:/Request order confirmation/}).click();
  await expect(page.locator('form [role="status"]')).toHaveText('Connection failed. Please try again.');
});
