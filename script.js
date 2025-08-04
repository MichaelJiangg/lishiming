// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 平滑滚动效果
    function smoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // 阅读进度指示器
    function createProgressBar() {
        const progressBar = document.createElement('div');
        progressBar.id = 'reading-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(to right, #667eea, #764ba2);
            z-index: 9999;
            transition: width 0.3s ease;
        `;
        document.body.appendChild(progressBar);

        window.addEventListener('scroll', function() {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            progressBar.style.width = scrolled + '%';
        });
    }

    // 章节导航
    function createChapterNav() {
        const chapters = document.querySelectorAll('.chapter-title');
        if (chapters.length === 0) return;

        const nav = document.createElement('nav');
        nav.id = 'chapter-nav';
        nav.style.cssText = `
            position: fixed;
            right: 20px;
            top: 50%;
            transform: translateY(-50%);
            background: rgba(255, 255, 255, 0.95);
            border-radius: 10px;
            padding: 15px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
            max-width: 200px;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;

        const navTitle = document.createElement('h4');
        navTitle.textContent = '章节导航';
        navTitle.style.cssText = `
            margin-bottom: 10px;
            color: #34495e;
            font-size: 14px;
            text-align: center;
            border-bottom: 1px solid #eee;
            padding-bottom: 8px;
        `;
        nav.appendChild(navTitle);

        const navList = document.createElement('ul');
        navList.style.cssText = `
            list-style: none;
            padding: 0;
            margin: 0;
        `;

        chapters.forEach((chapter, index) => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = `#chapter-${index}`;
            a.textContent = chapter.textContent;
            a.style.cssText = `
                display: block;
                padding: 5px 0;
                color: #7f8c8d;
                text-decoration: none;
                font-size: 12px;
                transition: color 0.3s ease;
                border-left: 2px solid transparent;
                padding-left: 8px;
            `;
            
            // 为章节添加ID
            chapter.parentElement.id = `chapter-${index}`;
            
            a.addEventListener('mouseenter', function() {
                this.style.color = '#3498db';
                this.style.borderLeftColor = '#3498db';
            });
            
            a.addEventListener('mouseleave', function() {
                this.style.color = '#7f8c8d';
                this.style.borderLeftColor = 'transparent';
            });

            a.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });

            li.appendChild(a);
            navList.appendChild(li);
        });

        nav.appendChild(navList);
        document.body.appendChild(nav);

        // 显示/隐藏导航
        let scrollTimer = null;
        window.addEventListener('scroll', function() {
            nav.style.opacity = '1';
            
            clearTimeout(scrollTimer);
            scrollTimer = setTimeout(function() {
                if (window.innerWidth > 768) {
                    nav.style.opacity = '0.7';
                }
            }, 2000);
        });

        // 移动端隐藏导航
        if (window.innerWidth <= 768) {
            nav.style.display = 'none';
        }
    }

    // 文字效果
    function addTextEffects() {
        const paragraphs = document.querySelectorAll('.chapter-content p');
        
        paragraphs.forEach(p => {
            // 为重要人物名字添加特殊样式
            const importantNames = ['李世民', '李渊', '李世恪', '李元吉', '玄武门'];
            importantNames.forEach(name => {
                const regex = new RegExp(`(${name})`, 'g');
                p.innerHTML = p.innerHTML.replace(regex, `<span class="important-name">$1</span>`);
            });
        });

        // 添加特殊样式
        const style = document.createElement('style');
        style.textContent = `
            .important-name {
                font-weight: 600;
                color: #e74c3c;
                position: relative;
                transition: all 0.3s ease;
            }
            
            .important-name:hover {
                color: #c0392b;
                text-shadow: 1px 1px 2px rgba(231, 76, 60, 0.3);
            }
        `;
        document.head.appendChild(style);
    }

    // 返回顶部按钮
    function createBackToTop() {
        const button = document.createElement('button');
        button.innerHTML = '↑';
        button.id = 'back-to-top';
        button.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            font-size: 20px;
            cursor: pointer;
            opacity: 0;
            transform: translateY(100px);
            transition: all 0.3s ease;
            z-index: 1000;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;

        button.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(0) scale(1.1)';
        });

        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });

        document.body.appendChild(button);

        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                button.style.opacity = '1';
                button.style.transform = 'translateY(0)';
            } else {
                button.style.opacity = '0';
                button.style.transform = 'translateY(100px)';
            }
        });
    }

    // 格式切换功能
    function initFormatSwitch() {
        const dramaBtn = document.getElementById('drama-btn');
        const novelBtn = document.getElementById('novel-btn');
        const dramaContent = document.getElementById('drama-content');
        const novelContent = document.getElementById('novel-content');

        function switchToFormat(format) {
            if (format === 'drama') {
                dramaBtn.classList.add('active');
                novelBtn.classList.remove('active');
                dramaContent.style.display = 'block';
                novelContent.style.display = 'none';
                
                // 更新页面样式
                document.body.style.background = 'linear-gradient(135deg, #1a1a1a 0%, #2c3e50 100%)';
                
                // 重新创建短剧版本的导航
                createEpisodeNav();
            } else {
                novelBtn.classList.add('active');
                dramaBtn.classList.remove('active');
                novelContent.style.display = 'block';
                dramaContent.style.display = 'none';
                
                // 恢复原始页面样式
                document.body.style.background = 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)';
                
                // 重新创建小说版本的导航
                createChapterNav();
            }
            
            // 重新创建进度条
            createProgressBar();
            
            // 滚动到顶部
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        dramaBtn.addEventListener('click', () => switchToFormat('drama'));
        novelBtn.addEventListener('click', () => switchToFormat('novel'));
        
        // 默认显示短剧版本
        switchToFormat('drama');
    }

    // 短剧版本的导航
    function createEpisodeNav() {
        // 删除现有导航
        const existingNav = document.getElementById('chapter-nav');
        if (existingNav) {
            existingNav.remove();
        }

        const episodes = document.querySelectorAll('.episode-title');
        if (episodes.length === 0) return;

        const nav = document.createElement('nav');
        nav.id = 'chapter-nav';
        nav.style.cssText = `
            position: fixed;
            right: 20px;
            top: 50%;
            transform: translateY(-50%);
            background: rgba(26, 26, 26, 0.95);
            border: 2px solid #e74c3c;
            border-radius: 15px;
            padding: 15px;
            box-shadow: 0 8px 25px rgba(231,76,60,0.3);
            max-width: 200px;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;

        const navTitle = document.createElement('h4');
        navTitle.textContent = '剧集导航';
        navTitle.style.cssText = `
            margin-bottom: 10px;
            color: #e74c3c;
            font-size: 14px;
            text-align: center;
            border-bottom: 1px solid #e74c3c;
            padding-bottom: 8px;
        `;
        nav.appendChild(navTitle);

        const navList = document.createElement('ul');
        navList.style.cssText = `
            list-style: none;
            padding: 0;
            margin: 0;
        `;

        episodes.forEach((episode, index) => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = `#episode-${index}`;
            a.textContent = episode.textContent;
            a.style.cssText = `
                display: block;
                padding: 5px 0;
                color: #95a5a6;
                text-decoration: none;
                font-size: 12px;
                transition: color 0.3s ease;
                border-left: 2px solid transparent;
                padding-left: 8px;
            `;
            
            episode.parentElement.id = `episode-${index}`;
            
            a.addEventListener('mouseenter', function() {
                this.style.color = '#e74c3c';
                this.style.borderLeftColor = '#e74c3c';
            });
            
            a.addEventListener('mouseleave', function() {
                this.style.color = '#95a5a6';
                this.style.borderLeftColor = 'transparent';
            });

            a.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });

            li.appendChild(a);
            navList.appendChild(li);
        });

        nav.appendChild(navList);
        document.body.appendChild(nav);

        // 显示/隐藏导航
        let scrollTimer = null;
        window.addEventListener('scroll', function() {
            nav.style.opacity = '1';
            
            clearTimeout(scrollTimer);
            scrollTimer = setTimeout(function() {
                if (window.innerWidth > 768) {
                    nav.style.opacity = '0.7';
                }
            }, 2000);
        });

        if (window.innerWidth <= 768) {
            nav.style.display = 'none';
        }
    }

    // 初始化所有功能
    initFormatSwitch();
    smoothScroll();
    createProgressBar();
    addTextEffects();
    createBackToTop();

    // 延迟显示内容（增强动画效果）
    function animateContent() {
        setTimeout(function() {
            const chapters = document.querySelectorAll('.chapter');
            const episodes = document.querySelectorAll('.episode');
            
            // 小说版本动画
            chapters.forEach((chapter, index) => {
                setTimeout(function() {
                    chapter.style.opacity = '1';
                    chapter.style.transform = 'translateY(0)';
                }, index * 100);
            });
            
            // 短剧版本动画
            episodes.forEach((episode, index) => {
                episode.style.opacity = '0';
                episode.style.transform = 'translateY(20px)';
                episode.style.transition = 'all 0.8s ease';
                
                setTimeout(function() {
                    episode.style.opacity = '1';
                    episode.style.transform = 'translateY(0)';
                }, index * 150);
            });
        }, 300);
    }
    
    // 初始化动画
    animateContent();

    console.log('🎬 《食界帝王》- 现代版玄武门之变已加载完成');
    console.log('📱 短剧版本：快节奏，强冲突，密集反转');
    console.log('📚 小说版本：深度描写，细节丰富，情节完整');
    console.log('🎯 点击切换按钮体验不同的阅读模式！');
});