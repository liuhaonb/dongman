// 模拟数据

// 分类数据
const categoriesData = [
    {
        id: 1,
        name: '动漫壁纸',
        description: '12,580 张',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=%E7%B2%BE%E7%BE%8E%E5%8A%A8%E6%BC%AB%E5%A3%81%E7%BA%B8%EF%BC%8C%E6%A2%A6%E5%B9%BB%E8%89%B2%E5%BD%A9%EF%BC%8C%E9%AB%98%E6%B8%85%E7%94%BB%E8%B4%A8&image_size=landscape_4_3'
    },
    {
        id: 2,
        name: '二次元插画',
        description: '8,430 张',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=%E4%BA%8C%E6%AC%A1%E5%85%83%E6%8F%92%E7%94%BB%EF%BC%8C%E7%BB%B4%E7%BE%8E%E5%A5%B3%E7%94%9F%EF%BC%8C%E8%89%BA%E6%9C%AF%E9%A3%8E%E6%A0%BC&image_size=landscape_4_3'
    },
    {
        id: 3,
        name: '古风动漫',
        description: '5,670 张',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=%E5%8F%A4%E9%A3%8E%E5%8A%A8%E6%BC%AB%EF%BC%8C%E5%8F%A4%E4%BB%A3%E7%BE%8E%E5%A5%B3%EF%BC%8C%E6%A2%A8%E8%8A%B1%E9%A3%9E%E8%90%BD&image_size=landscape_4_3'
    },
    {
        id: 4,
        name: '角色头像',
        description: '9,240 张',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=%E5%8A%A8%E6%BC%AB%E8%A7%92%E8%89%B2%E5%A4%B4%E5%83%8F%EF%BC%8C%E5%8F%AF%E7%88%B1%E5%A5%B3%E7%94%9F%EF%BC%8C%E7%B2%BE%E8%87%B4%E7%94%BB%E9%A3%8E&image_size=landscape_4_3'
    },
    {
        id: 5,
        name: '治愈风景',
        description: '4,890 张',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=%E6%B2%BB%E6%84%88%E9%A3%8E%E6%99%AF%EF%BC%8C%E9%98%B3%E5%85%89%E6%A0%91%E6%9E%97%EF%BC%8C%E5%B9%B3%E9%9D%99%E7%BE%8E%E5%A5%BD&image_size=landscape_4_3'
    },
    {
        id: 6,
        name: '同人作品',
        description: '7,350 张',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=%E5%90%8C%E4%BA%BA%E5%88%9B%E4%BD%9C%EF%BC%8C%E5%8A%A8%E6%BC%AB%E8%A7%92%E8%89%B2%EF%BC%8C%E5%8E%9F%E5%88%9B%E7%94%BB%E4%BD%9C&image_size=landscape_4_3'
    },
    {
        id: 7,
        name: '高清横屏',
        description: '6,780 张',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=%E9%AB%98%E6%B8%85%E6%A8%AA%E5%B1%8F%E5%A3%81%E7%BA%B8%EF%BC%8C%E5%AE%BD%E5%B1%8F%E7%94%BB%E9%9D%A2%EF%BC%8C%E8%89%BA%E6%9C%AF%E6%91%84%E5%BD%B1&image_size=landscape_4_3'
    },
    {
        id: 8,
        name: '高清竖屏',
        description: '8,920 张',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=%E9%AB%98%E6%B8%85%E7%AB%96%E5%B1%8F%E5%A3%81%E7%BA%B8%EF%BC%8C%E6%89%8B%E6%9C%BA%E5%A3%81%E7%BA%B8%EF%BC%8C%E7%BB%B4%E7%BE%8E%E7%94%BB%E9%A3%8E&image_size=landscape_4_3'
    }
];

// 风格标签数据
const styleTags = [
    { id: 1, name: '日系', count: 15680 },
    { id: 2, name: '韩系', count: 8920 },
    { id: 3, name: '欧美', count: 5670 },
    { id: 4, name: '国风', count: 7890 },
    { id: 5, name: 'Q版', count: 4560 },
    { id: 6, name: '写实', count: 3450 },
    { id: 7, name: '像素风', count: 2340 },
    { id: 8, name: '水彩', count: 6780 }
];

// 题材标签数据
const themeTags = [
    { id: 1, name: '校园', count: 12340 },
    { id: 2, name: '恋爱', count: 9870 },
    { id: 3, name: '战斗', count: 8760 },
    { id: 4, name: '奇幻', count: 11230 },
    { id: 5, name: '科幻', count: 6540 },
    { id: 6, name: '恐怖', count: 4320 },
    { id: 7, name: '搞笑', count: 7650 },
    { id: 8, name: '日常', count: 8910 }
];

// 图片数据生成函数
function generateImageData(count, type = 'featured') {
    const titles = [
        '星空下的少女', '樱花飘落时', '梦幻城堡', '街角的相遇',
        '雨中的思念', '夕阳下的告白', '冰雪奇缘', '花火之夜',
        '月夜精灵', '蝴蝶少女', '海洋之心', '森林奇遇',
        '云端漫步', '时光倒流', '彼岸花开', '星光璀璨'
    ];

    const tagSets = [
        ['日系', '少女', '唯美'],
        ['古风', '风景', '治愈'],
        ['校园', '恋爱', '清新'],
        ['奇幻', '战斗', '热血'],
        ['科幻', '未来', '科技'],
        ['Q版', '可爱', '萌系'],
        ['水彩', '艺术', '手绘'],
        ['像素风', '复古', '游戏']
    ];

    const descriptions = [
        '这是一幅精美的二次元插画，展现了梦幻般的场景和细腻的画风。作品采用了柔和的色彩搭配，营造出温馨浪漫的氛围。',
        '高清动漫壁纸，适合作为手机或电脑桌面。画面细节丰富，色彩鲜艳，展现了独特的艺术风格和精湛的绘画技巧。',
        '治愈系风景插画，让人心旷神怡。完美的光影效果和细腻的笔触，呈现出一个宁静而美好的世界。'
    ];

    const images = [];
    
    for (let i = 0; i < count; i++) {
        const titleIndex = Math.floor(Math.random() * titles.length);
        const tagIndex = Math.floor(Math.random() * tagSets.length);
        const descIndex = Math.floor(Math.random() * descriptions.length);
        
        const baseLikes = 1000 + Math.floor(Math.random() * 9000);
        const baseFavorites = 500 + Math.floor(Math.random() * 5000);
        const baseViews = 10000 + Math.floor(Math.random() * 90000);
        
        // 根据类型调整数值
        let multiplier = 1;
        if (type === 'hot') multiplier = 1.5;
        else if (type === 'latest') multiplier = 0.8;
        
        const imagePrompts = [
            '%E7%BB%B4%E7%BE%8E%E5%8A%A8%E6%BC%AB%E5%B0%91%E5%A5%B3%EF%BC%8C%E6%A2%A6%E5%B9%BB%E8%89%B2%E5%BD%A9%EF%BC%8C%E9%AB%98%E6%B8%85%E7%94%BB%E8%B4%A8',
            '%E5%8F%A4%E9%A3%8E%E5%8A%A8%E6%BC%AB%E7%BE%8E%E5%A5%B3%EF%BC%8C%E6%A2%A8%E8%8A%B1%E9%A3%9E%E8%90%BD%EF%BC%8C%E5%B8%88%E6%88%8F%E9%A3%8E%E6%A0%BC',
            '%E6%B2%BB%E6%84%88%E7%B3%BB%E9%A3%8E%E6%99%AF%EF%BC%8C%E9%98%B3%E5%85%89%E6%A0%91%E6%9E%97%EF%BC%8C%E5%B9%B3%E9%9D%99%E7%BE%8E%E5%A5%BD',
            '%E4%BA%8C%E6%AC%A1%E5%85%83%E5%8F%AF%E7%88%B1%E5%B0%91%E5%A5%B3%EF%BC%8C%E7%B2%BE%E8%87%B4%E7%94%BB%E9%A3%8E%EF%BC%8C%E6%B8%A9%E6%9A%96%E8%89%B2%E8%B0%83',
            '%E5%A5%87%E5%B9%BB%E4%B8%96%E7%95%8C%E6%99%AF%E8%A7%82%EF%BC%8C%E9%BE%99%E6%97%8F%E5%B7%AE%E9%A3%8E%E6%A0%BC%EF%BC%8C%E7%82%AB%E5%BD%A9%E7%89%B9%E6%95%88',
            '%E6%A0%A1%E6%8B%9F%E7%94%9F%E6%B4%BB%E6%A0%A1%E5%BC%8F%E5%8A%A8%E6%BC%AB%EF%BC%8C%E5%8F%AF%E7%88%B1%E8%A7%92%E8%89%B2%EF%BC%8C%E6%B8%A9%E9%A6%A8%E6%97%A5%E5%B8%B8'
        ];
        
        const promptIndex = Math.floor(Math.random() * imagePrompts.length);
        
        images.push({
            id: type + '-' + (i + 1),
            title: titles[titleIndex] + (i > 0 ? ' ' + (i + 1) : ''),
            image: `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${imagePrompts[promptIndex]}&image_size=landscape_4_3`,
            tags: [...tagSets[tagIndex], type === 'featured' ? '精选' : type === 'hot' ? '热门' : '最新'],
            likes: Math.floor(baseLikes * multiplier),
            favorites: Math.floor(baseFavorites * multiplier),
            views: Math.floor(baseViews * multiplier),
            description: descriptions[descIndex],
            category: categoriesData[Math.floor(Math.random() * categoriesData.length)].name,
            uploadTime: new Date(Date.now() - Math.floor(Math.random() * 30 * 24 * 60 * 60 * 1000)).toISOString()
        });
    }
    
    return images;
}

// 生成各区域图片数据
const featuredImages = generateImageData(8, 'featured');
const hotImages = generateImageData(12, 'hot');
const latestImages = generateImageData(16, 'latest');

// 排行榜数据
const galleryRanking = generateImageData(10, 'hot').sort((a, b) => b.views - a.views);
const illustrationRanking = generateImageData(10, 'featured').sort((a, b) => b.likes - a.likes);
const favoritesRanking = generateImageData(10, 'hot').sort((a, b) => b.favorites - a.favorites);

// 相关图片数据
function getRelatedImages(excludeId, count = 6) {
    const allImages = [...featuredImages, ...hotImages, ...latestImages];
    return allImages
        .filter(img => img.id !== excludeId)
        .sort(() => Math.random() - 0.5)
        .slice(0, count);
}

// 搜索功能
function searchImages(keyword) {
    const allImages = [...featuredImages, ...hotImages, ...latestImages];
    const lowerKeyword = keyword.toLowerCase();
    
    return allImages.filter(img => {
        return img.title.toLowerCase().includes(lowerKeyword) ||
               img.tags.some(tag => tag.toLowerCase().includes(lowerKeyword)) ||
               img.category.toLowerCase().includes(lowerKeyword);
    });
}

// 按分类筛选
function filterByCategory(categoryName) {
    const allImages = [...featuredImages, ...hotImages, ...latestImages];
    return allImages.filter(img => img.category === categoryName);
}

// 按标签筛选
function filterByTags(tags) {
    const allImages = [...featuredImages, ...hotImages, ...latestImages];
    return allImages.filter(img => 
        tags.some(tag => img.tags.includes(tag))
    );
}