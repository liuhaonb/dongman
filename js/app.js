// 主应用逻辑

document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有功能
    initCarousel();
    initCategories();
    initTags();
    initImageGrids();
    initRanking();
    initSearch();
    initModal();
    initScrollEffects();
    initNavigation();
    initUpload();
});

// 轮播图功能
function initCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    let currentSlide = 0;
    let autoPlayInterval;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            indicators[i].classList.remove('active');
        });
        
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }

    function prevSlide() {
        const prev = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(prev);
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }

    // 按钮点击事件
    prevBtn.addEventListener('click', () => {
        stopAutoPlay();
        prevSlide();
        startAutoPlay();
    });

    nextBtn.addEventListener('click', () => {
        stopAutoPlay();
        nextSlide();
        startAutoPlay();
    });

    // 指示器点击事件
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            stopAutoPlay();
            showSlide(index);
            startAutoPlay();
        });
    });

    // 开始自动播放
    startAutoPlay();

    // 鼠标悬停时暂停
    const carousel = document.querySelector('.carousel-container');
    carousel.addEventListener('mouseenter', stopAutoPlay);
    carousel.addEventListener('mouseleave', startAutoPlay);
}

// 分类功能
function initCategories() {
    const categoriesGrid = document.getElementById('categories-grid');
    
    categoriesData.forEach(category => {
        const categoryCard = document.createElement('div');
        categoryCard.className = 'category-card';
        categoryCard.innerHTML = `
            <img src="${category.image}" alt="${category.name}">
            <div class="category-info">
                <h3>${category.name}</h3>
                <p>${category.description}</p>
            </div>
        `;
        
        categoryCard.addEventListener('click', () => {
            filterByCategoryClick(category.name);
        });
        
        categoriesGrid.appendChild(categoryCard);
    });
}

// 按分类筛选
function filterByCategoryClick(categoryName) {
    const filteredImages = filterByCategory(categoryName);
    
    // 滚动到精选区域并显示筛选结果
    const featuredSection = document.getElementById('featured');
    featuredSection.scrollIntoView({ behavior: 'smooth' });
    
    // 更新标题
    const sectionHeader = featuredSection.querySelector('.section-header');
    sectionHeader.innerHTML = `
        <h2>${categoryName}</h2>
        <p>共找到 ${filteredImages.length} 张相关图片</p>
    `;
    
    // 更新图片网格
    updateImageGrid('featured-grid', filteredImages);
}

// 标签功能
function initTags() {
    const styleTagsContainer = document.getElementById('style-tags');
    const themeTagsContainer = document.getElementById('theme-tags');
    let activeTags = [];

    function createTag(tag, container) {
        const tagElement = document.createElement('span');
        tagElement.className = 'tag-item';
        tagElement.textContent = `${tag.name} (${tag.count})`;
        tagElement.dataset.tagName = tag.name;
        
        tagElement.addEventListener('click', () => {
            tagElement.classList.toggle('active');
            
            if (tagElement.classList.contains('active')) {
                if (!activeTags.includes(tag.name)) {
                    activeTags.push(tag.name);
                }
            } else {
                activeTags = activeTags.filter(t => t !== tag.name);
            }
            
            applyTagFilter();
        });
        
        container.appendChild(tagElement);
    }

    function applyTagFilter() {
        if (activeTags.length === 0) {
            // 没有选中标签，显示默认内容
            updateImageGrid('featured-grid', featuredImages);
            const featuredSection = document.getElementById('featured');
            const sectionHeader = featuredSection.querySelector('.section-header');
            sectionHeader.innerHTML = `
                <h2>精选插画推荐</h2>
                <p>每日精选优质动漫插画</p>
            `;
            return;
        }
        
        const filteredImages = filterByTags(activeTags);
        
        const featuredSection = document.getElementById('featured');
        const sectionHeader = featuredSection.querySelector('.section-header');
        sectionHeader.innerHTML = `
            <h2>标签筛选结果</h2>
            <p>标签: ${activeTags.join(', ')} - 共找到 ${filteredImages.length} 张图片</p>
        `;
        
        updateImageGrid('featured-grid', filteredImages);
    }

    styleTags.forEach(tag => createTag(tag, styleTagsContainer));
    themeTags.forEach(tag => createTag(tag, themeTagsContainer));
}

// 图片网格功能
function initImageGrids() {
    updateImageGrid('featured-grid', featuredImages);
    updateImageGrid('hot-grid', hotImages);
    updateImageGrid('latest-grid', latestImages.slice(0, 8));
    
    // 加载更多按钮
    const loadMoreBtn = document.getElementById('load-more');
    let displayedCount = 8;
    
    loadMoreBtn.addEventListener('click', () => {
        displayedCount += 8;
        const imagesToShow = latestImages.slice(0, Math.min(displayedCount, latestImages.length));
        updateImageGrid('latest-grid', imagesToShow);
        
        if (displayedCount >= latestImages.length) {
            loadMoreBtn.textContent = '没有更多了';
            loadMoreBtn.disabled = true;
            loadMoreBtn.style.opacity = '0.5';
            loadMoreBtn.style.cursor = 'not-allowed';
        }
    });
}

// 更新图片网格
function updateImageGrid(containerId, images) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    images.forEach(image => {
        const card = createImageCard(image);
        container.appendChild(card);
    });
}

// 创建图片卡片
function createImageCard(image) {
    const card = document.createElement('div');
    card.className = 'image-card';
    card.dataset.imageId = image.id;
    
    card.innerHTML = `
        <div class="card-image">
            <img src="${image.image}" alt="${image.title}" loading="lazy">
            <div class="card-overlay">
                <div class="overlay-btns">
                    <button class="overlay-btn view-btn" title="查看详情">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                            <circle cx="12" cy="12" r="3"/>
                        </svg>
                    </button>
                    <button class="overlay-btn like-btn" title="点赞">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                        </svg>
                    </button>
                    <button class="overlay-btn favorite-btn" title="收藏">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
        <div class="card-info">
            <h3 class="card-title">${image.title}</h3>
            <div class="card-tags">
                ${image.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
            <div class="card-stats">
                <span class="stat">
                    <span>❤️</span>
                    <span>${formatNumber(image.likes)}</span>
                </span>
                <span class="stat">
                    <span>⭐</span>
                    <span>${formatNumber(image.favorites)}</span>
                </span>
                <span class="stat">
                    <span>👁️</span>
                    <span>${formatNumber(image.views)}</span>
                </span>
            </div>
        </div>
    `;
    
    // 点击卡片打开详情
    card.addEventListener('click', (e) => {
        if (!e.target.closest('.overlay-btn')) {
            openImageModal(image);
        }
    });
    
    // 查看详情按钮
    const viewBtn = card.querySelector('.view-btn');
    viewBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openImageModal(image);
    });
    
    // 点赞按钮
    const likeBtn = card.querySelector('.like-btn');
    likeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        likeBtn.classList.toggle('liked');
        likeBtn.style.background = likeBtn.classList.contains('liked') ? '#ff6b6b' : 'rgba(255, 255, 255, 0.9)';
        likeBtn.style.color = likeBtn.classList.contains('liked') ? 'white' : '#667eea';
    });
    
    // 收藏按钮
    const favoriteBtn = card.querySelector('.favorite-btn');
    favoriteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        favoriteBtn.classList.toggle('favorited');
        favoriteBtn.style.background = favoriteBtn.classList.contains('favorited') ? '#ffd93d' : 'rgba(255, 255, 255, 0.9)';
        favoriteBtn.style.color = favoriteBtn.classList.contains('favorited') ? 'white' : '#667eea';
    });
    
    return card;
}

// 格式化数字
function formatNumber(num) {
    if (num >= 10000) {
        return (num / 10000).toFixed(1) + 'w';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'k';
    }
    return num;
}

// 排行榜功能
function initRanking() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.ranking-tab-content');
    
    // 初始化各排行榜
    updateRankingList('gallery-ranking', galleryRanking);
    updateRankingList('illustration-ranking', illustrationRanking);
    updateRankingList('favorites-ranking', favoritesRanking);
    
    // 标签切换
    tabBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            btn.classList.add('active');
            tabContents[index].classList.add('active');
        });
    });
}

// 更新排行榜列表
function updateRankingList(containerId, images) {
    const container = document.getElementById(containerId);
    const list = document.createElement('div');
    list.className = 'ranking-list';
    
    images.forEach((image, index) => {
        const rankNum = index + 1;
        const rankClass = rankNum <= 3 ? `top-${rankNum}` : 'normal';
        
        const item = document.createElement('div');
        item.className = 'ranking-item';
        item.innerHTML = `
            <div class="ranking-number ${rankClass}">${rankNum}</div>
            <div class="ranking-image">
                <img src="${image.image}" alt="${image.title}">
            </div>
            <div class="ranking-info">
                <h4 class="ranking-title">${image.title}</h4>
                <div class="ranking-tags">
                    ${image.tags.slice(0, 3).map(tag => `<span class="ranking-tag">${tag}</span>`).join('')}
                </div>
            </div>
            <div class="ranking-stats">
                <span class="ranking-stat">
                    <span>❤️</span>
                    <span>${formatNumber(image.likes)}</span>
                </span>
                <span class="ranking-stat">
                    <span>⭐</span>
                    <span>${formatNumber(image.favorites)}</span>
                </span>
                <span class="ranking-stat">
                    <span>👁️</span>
                    <span>${formatNumber(image.views)}</span>
                </span>
            </div>
        `;
        
        item.addEventListener('click', () => {
            openImageModal(image);
        });
        
        list.appendChild(item);
    });
    
    container.innerHTML = '';
    container.appendChild(list);
}

// 搜索功能
function initSearch() {
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    
    let searchTimeout;
    
    function performSearch() {
        const keyword = searchInput.value.trim();
        if (!keyword) {
            // 清空搜索，恢复默认
            updateImageGrid('featured-grid', featuredImages);
            const featuredSection = document.getElementById('featured');
            const sectionHeader = featuredSection.querySelector('.section-header');
            sectionHeader.innerHTML = `
                <h2>精选插画推荐</h2>
                <p>每日精选优质动漫插画</p>
            `;
            return;
        }
        
        const results = searchImages(keyword);
        
        // 滚动到精选区域显示搜索结果
        const featuredSection = document.getElementById('featured');
        featuredSection.scrollIntoView({ behavior: 'smooth' });
        
        // 更新标题
        const sectionHeader = featuredSection.querySelector('.section-header');
        sectionHeader.innerHTML = `
            <h2>搜索结果: "${keyword}"</h2>
            <p>共找到 ${results.length} 张相关图片</p>
        `;
        
        // 更新图片网格
        updateImageGrid('featured-grid', results);
    }
    
    searchBtn.addEventListener('click', performSearch);
    
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // 实时搜索（带防抖）
    searchInput.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(performSearch, 500);
    });
}

// 模态框功能
function initModal() {
    const modal = document.getElementById('image-modal');
    const closeBtn = document.getElementById('close-modal');
    
    closeBtn.addEventListener('click', closeImageModal);
    
    // 点击模态框外部关闭
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeImageModal();
        }
    });
    
    // ESC键关闭
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeImageModal();
        }
    });
}

// 打开图片详情模态框
function openImageModal(image) {
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalTags = document.getElementById('modal-tags');
    const modalLikes = document.getElementById('modal-likes');
    const modalFavorites = document.getElementById('modal-favorites');
    const modalViews = document.getElementById('modal-views');
    const modalDescription = document.getElementById('modal-description');
    const relatedGrid = document.getElementById('related-grid');
    
    // 填充内容
    modalImg.src = image.image;
    modalImg.alt = image.title;
    modalTitle.textContent = image.title;
    modalLikes.textContent = formatNumber(image.likes);
    modalFavorites.textContent = formatNumber(image.favorites);
    modalViews.textContent = formatNumber(image.views);
    modalDescription.textContent = image.description;
    
    // 填充标签
    modalTags.innerHTML = image.tags.map(tag => 
        `<span class="tag">${tag}</span>`
    ).join('');
    
    // 填充相关图片
    const relatedImages = getRelatedImages(image.id, 6);
    relatedGrid.innerHTML = '';
    
    relatedImages.forEach(relImg => {
        const relItem = document.createElement('div');
        relItem.className = 'related-item';
        relItem.innerHTML = `<img src="${relImg.image}" alt="${relImg.title}">`;
        
        relItem.addEventListener('click', () => {
            openImageModal(relImg);
        });
        
        relatedGrid.appendChild(relItem);
    });
    
    // 显示模态框
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // 下载按钮
    const downloadBtn = modal.querySelector('.download-btn');
    downloadBtn.onclick = () => {
        alert('提示：请右键点击图片，选择"另存为"来保存图片');
    };
    
    // 收藏按钮
    const favoriteBtn = modal.querySelector('.favorite-btn');
    let isFavorited = false;
    favoriteBtn.onclick = () => {
        isFavorited = !isFavorited;
        if (isFavorited) {
            favoriteBtn.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffd93d" stroke="#ffd93d" stroke-width="2">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                </svg>
                已收藏
            `;
        } else {
            favoriteBtn.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                </svg>
                收藏
            `;
        }
    };
}

// 关闭模态框
function closeImageModal() {
    const modal = document.getElementById('image-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// 滚动效果
function initScrollEffects() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // 平滑滚动到锚点
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// 导航栏高亮
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = ['featured', 'categories', 'ranking', 'latest'];
    
    window.addEventListener('scroll', () => {
        let currentSection = '';
        
        sections.forEach(sectionId => {
            const section = document.getElementById(sectionId);
            if (section) {
                const sectionTop = section.offsetTop - 100;
                if (window.scrollY >= sectionTop) {
                    currentSection = sectionId;
                }
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${currentSection}` || (currentSection === '' && href === '#')) {
                link.classList.add('active');
            }
        });
    });
}

// 图片懒加载优化
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// 上传功能
function initUpload() {
    const uploadBtn = document.getElementById('upload-btn');
    const uploadModal = document.getElementById('upload-modal');
    const closeUploadModal = document.getElementById('close-upload-modal');
    const uploadArea = document.getElementById('upload-area');
    const fileInput = document.getElementById('file-input');
    const selectFileBtn = document.getElementById('select-file-btn');
    const uploadPreview = document.getElementById('upload-preview');
    const previewGrid = document.getElementById('preview-grid');
    const uploadForm = document.getElementById('upload-form');
    const cancelUploadBtn = document.getElementById('cancel-upload-btn');
    const confirmUploadBtn = document.getElementById('confirm-upload-btn');
    const uploadProgress = document.getElementById('upload-progress');
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    const uploadSuccess = document.getElementById('upload-success');
    const continueUploadBtn = document.getElementById('continue-upload-btn');
    
    let selectedFiles = [];
    
    // 打开上传模态框
    uploadBtn.addEventListener('click', () => {
        resetUploadModal();
        uploadModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    // 关闭上传模态框
    function closeUploadModalFunc() {
        uploadModal.classList.remove('active');
        document.body.style.overflow = '';
        resetUploadModal();
    }
    
    closeUploadModal.addEventListener('click', closeUploadModalFunc);
    
    // 点击模态框外部关闭
    uploadModal.addEventListener('click', (e) => {
        if (e.target === uploadModal) {
            closeUploadModalFunc();
        }
    });
    
    // ESC键关闭
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && uploadModal.classList.contains('active')) {
            closeUploadModalFunc();
        }
    });
    
    // 选择文件按钮
    selectFileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        fileInput.click();
    });
    
    // 点击上传区域选择文件
    uploadArea.addEventListener('click', (e) => {
        if (e.target !== selectFileBtn) {
            fileInput.click();
        }
    });
    
    // 文件选择变化
    fileInput.addEventListener('change', handleFileSelect);
    
    // 拖拽上传功能
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });
    
    uploadArea.addEventListener('dragleave', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        handleFiles(files);
    });
    
    // 处理文件选择
    function handleFileSelect(e) {
        const files = e.target.files;
        handleFiles(files);
    }
    
    // 处理文件
    function handleFiles(files) {
        if (!files || files.length === 0) return;
        
        // 过滤图片文件
        const imageFiles = Array.from(files).filter(file => 
            file.type.startsWith('image/')
        );
        
        if (imageFiles.length === 0) {
            alert('请选择有效的图片文件（JPG、PNG、GIF等）');
            return;
        }
        
        // 检查文件大小
        const validFiles = imageFiles.filter(file => {
            if (file.size > 10 * 1024 * 1024) {
                alert(`文件 ${file.name} 超过10MB限制，已跳过`);
                return false;
            }
            return true;
        });
        
        if (validFiles.length === 0) return;
        
        selectedFiles = validFiles;
        
        // 显示预览
        showPreview(selectedFiles);
        
        // 显示表单
        uploadArea.style.display = 'none';
        uploadPreview.style.display = 'block';
        uploadForm.style.display = 'block';
    }
    
    // 显示预览
    function showPreview(files) {
        previewGrid.innerHTML = '';
        
        files.forEach((file, index) => {
            const reader = new FileReader();
            
            reader.onload = (e) => {
                const previewItem = document.createElement('div');
                previewItem.className = 'preview-item';
                previewItem.innerHTML = `
                    <img src="${e.target.result}" alt="${file.name}">
                    <button class="preview-remove" data-index="${index}">×</button>
                `;
                
                previewGrid.appendChild(previewItem);
                
                // 删除按钮事件
                const removeBtn = previewItem.querySelector('.preview-remove');
                removeBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const removeIndex = parseInt(removeBtn.dataset.index);
                    removeFile(removeIndex);
                });
            };
            
            reader.readAsDataURL(file);
        });
    }
    
    // 删除文件
    function removeFile(index) {
        selectedFiles.splice(index, 1);
        
        if (selectedFiles.length === 0) {
            // 没有文件了，重置
            resetUploadModal();
        } else {
            // 重新显示预览
            showPreview(selectedFiles);
        }
    }
    
    // 重置上传模态框
    function resetUploadModal() {
        selectedFiles = [];
        fileInput.value = '';
        
        uploadArea.style.display = 'block';
        uploadPreview.style.display = 'none';
        uploadForm.style.display = 'none';
        uploadProgress.style.display = 'none';
        uploadSuccess.style.display = 'none';
        
        // 清空表单
        document.getElementById('upload-title-input').value = '';
        document.getElementById('upload-category-select').value = '';
        document.getElementById('upload-tags-input').value = '';
        document.getElementById('upload-description-input').value = '';
    }
    
    // 取消上传
    cancelUploadBtn.addEventListener('click', () => {
        closeUploadModalFunc();
    });
    
    // 确认上传
    confirmUploadBtn.addEventListener('click', () => {
        const title = document.getElementById('upload-title-input').value.trim();
        const category = document.getElementById('upload-category-select').value;
        
        if (!title) {
            alert('请输入作品名称');
            return;
        }
        
        if (!category) {
            alert('请选择分类');
            return;
        }
        
        // 模拟上传
        simulateUpload();
    });
    
    // 模拟上传
    function simulateUpload() {
        // 隐藏表单，显示进度
        uploadForm.style.display = 'none';
        uploadProgress.style.display = 'block';
        
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress > 100) progress = 100;
            
            progressFill.style.width = progress + '%';
            progressText.textContent = `上传中... ${Math.round(progress)}%`;
            
            if (progress >= 100) {
                clearInterval(interval);
                
                // 显示成功
                setTimeout(() => {
                    uploadProgress.style.display = 'none';
                    uploadSuccess.style.display = 'block';
                }, 500);
            }
        }, 200);
    }
    
    // 继续上传
    continueUploadBtn.addEventListener('click', () => {
        resetUploadModal();
    });
}