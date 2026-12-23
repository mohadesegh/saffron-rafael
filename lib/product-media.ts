const mediaRoot='/media/images';

export const collectionProductPrimaryImages=[
  '/images/saffron-1g-package.png',
  '/images/saffron-2g-package.png',
  '/images/saffron-3g-package.png',
] as const;

export const productMedia=[
  `${mediaRoot}/WhatsApp%20Image%202026-12-22%20at%2012.49.18.jpeg`,
  `${mediaRoot}/04fd87ef-aa71-44da-ac2e-b2beeb03ad9a.jpg`,
  `${mediaRoot}/243f39b9-848f-4be5-bfb2-b43ccb6007c1.jpg`,
  `${mediaRoot}/278d033e-d52d-4e32-88d4-9074955c21aa.jpg`,
  `${mediaRoot}/2e062cea-9fb3-4d33-ae53-1be1a4bd99a1.jpg`,
  `${mediaRoot}/3513affe-bd04-400d-81b3-54b2749cc0ce.jpg`,
  `${mediaRoot}/7506d139-9e0a-48a1-a4fc-8d639e388e53.jpg`,
  `${mediaRoot}/887a7125-c52a-4e8b-9ab1-a476fffba3f3.jpg`,
  `${mediaRoot}/8da6c570-dd43-4f2f-9af7-29a34cb00dbf.jpg`,
  `${mediaRoot}/d81fb206-ed91-4901-b09c-2f321d4997bd.jpg`,
  `${mediaRoot}/f6219449-b83e-47d0-9678-d49a05732df5.jpg`,
  `${mediaRoot}/f7a30b64-5de7-4d61-a3eb-f30b9f1257f5.jpg`,
  `${mediaRoot}/f982006f-7f54-401d-b501-4d48a9185249.jpg`,
  `${mediaRoot}/WhatsApp%20Image%202026-12-22%20at%2012.49.18%20(1).jpeg`,
  `${mediaRoot}/WhatsApp%20Image%202026-12-22%20at%2012.54.38.jpeg`,
  `${mediaRoot}/WhatsApp%20Image%202026-12-22%20at%2012.54.38%20(1).jpeg`,
  `${mediaRoot}/WhatsApp%20Image%202026-12-22%20at%2012.54.38%20(2).jpeg`,
  `${mediaRoot}/WhatsApp%20Image%202026-12-22%20at%2012.54.38%20(3).jpeg`,
  `${mediaRoot}/WhatsApp%20Image%202026-12-22%20at%2012.54.38%20(4).jpeg`,
  ...collectionProductPrimaryImages,
] as const;

export const collectionProductImageSets=[
  [collectionProductPrimaryImages[0],...productMedia.slice(2,5)],
  [collectionProductPrimaryImages[1],...productMedia.slice(6,9)],
  [collectionProductPrimaryImages[2],...productMedia.slice(10,12),productMedia[17]],
] as const;
export const collectionLineupImage=productMedia[14];
export const originNoteImage=productMedia[0];
export const collectionFinaleImage=productMedia[18];
