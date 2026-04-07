// 全局变量
let currentSlide = 0;
let isMusicPlaying = true;
let isAutoPlaying = true;
let currentStoryIndex = 0;
let autoPlayTimer = null;

// 页面加载完成后执行
window.addEventListener('DOMContentLoaded', function() {
    // 初始化轮播图
    initBannerSlider();
    
    // 初始化导航卡片点击事件
    initNavCards();
    
    // 初始化标签页切换
    initTabs();
    
    // 初始化故事筛选
    initStoryFilters();
    
    // 初始化角色选择
    initRoleSelection();
    
    // 初始化互动剧情

    
    // 初始化地图功能
    initMap();
    
    // 初始化点位详情标签页
    initSpotTabs();
    
    // 初始化登录功能
    initLogin();
    
    // 初始化个人中心功能
    initPersonalCenter();
});

// 初始化轮播图
function initBannerSlider() {
    const slides = document.querySelectorAll('.banner-slide');
    const indicators = document.querySelectorAll('.banner-indicator');
    if (slides.length === 0) return;
    
    function showSlide(index) {
        // 更新幻灯片
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (i === index) {
                slide.classList.add('active');
            }
        });
        // 更新指示器
        indicators.forEach((indicator, i) => {
            indicator.classList.remove('active');
            if (i === index) {
                indicator.classList.add('active');
            }
        });
        currentSlide = index;
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }
    
    function goToSlide(index) {
        showSlide(index);
    }
    
    // 暴露函数到全局
    window.nextSlide = nextSlide;
    window.prevSlide = prevSlide;
    window.goToSlide = goToSlide;
    
    // 自动轮播
    setInterval(nextSlide, 5000);
    
    // 显示第一张幻灯片
    showSlide(0);
}

// 初始化导航卡片点击事件
function initNavCards() {
    const navCards = document.querySelectorAll('.nav-card');
    navCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('.nav-title').textContent;
            switch(title) {
                case '我的抉择':
                    window.location.href = 'my-choice.html';
                    break;
                case '时空地图':
                    window.location.href = 'spacetime-map.html';
                    break;
                case '每日故事':
                    window.location.href = 'daily-stories.html';
                    break;
                case '数字记忆库':
                    window.location.href = 'digital-memory.html';
                    break;
                case '红色助农':
                    window.location.href = 'red-village.html';
                    break;
                case '个人中心':
                    window.location.href = 'personal-center.html';
                    break;
            }
        });
    });
}

// 初始化标签页切换
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // 移除所有标签页的活动状态
            tabBtns.forEach(b => b.classList.remove('active'));
            // 添加当前标签页的活动状态
            this.classList.add('active');
            
            // 这里可以添加内容切换逻辑
        });
    });
}

// 初始化故事筛选
function initStoryFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn, .story-filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // 移除所有筛选按钮的活动状态
            this.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
            // 添加当前筛选按钮的活动状态
            this.classList.add('active');
            
            // 这里可以添加筛选逻辑
        });
    });
}

// 初始化角色选择
function initRoleSelection() {
    const roleBtns = document.querySelectorAll('.role-card-btn');
    roleBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const roleName = this.parentElement.querySelector('.role-card-name').textContent;
            // 存储选择的角色
            localStorage.setItem('selectedRole', roleName);
            // 跳转到互动剧情页面
            window.location.href = 'interactive-story.html';
        });
    });
}

// 初始化互动剧情


// 初始化地图功能
function initMap() {
    const mapContainer = document.querySelector('.map-container');
    if (!mapContainer) return;
    
    // 模拟地图初始化
    console.log('地图初始化');
    
    // 我的位置按钮
    const myLocationBtn = document.querySelector('.map-control-btn:nth-child(1)');
    if (myLocationBtn) {
        myLocationBtn.addEventListener('click', function() {
            alert('正在定位...');
            // 这里可以添加定位逻辑
        });
    }
    
    // 线路规划按钮
    const routePlanBtn = document.querySelector('.map-control-btn:nth-child(2)');
    if (routePlanBtn) {
        routePlanBtn.addEventListener('click', function() {
            window.location.href = 'route-plan.html';
        });
    }
    
    // 我的打卡按钮
    const myCheckinBtn = document.querySelector('.map-control-btn:nth-child(3)');
    if (myCheckinBtn) {
        myCheckinBtn.addEventListener('click', function() {
            window.location.href = 'my-checkin.html';
        });
    }
    
    // 返回按钮
    const backBtn = document.querySelector('.map-back');
    if (backBtn) {
        backBtn.addEventListener('click', function() {
            window.location.href = 'index.html';
        });
    }
}

// 初始化点位详情标签页
function initSpotTabs() {
    const spotTabBtns = document.querySelectorAll('.spot-tab-btn');
    spotTabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // 移除所有标签页的活动状态
            spotTabBtns.forEach(b => b.classList.remove('active'));
            // 添加当前标签页的活动状态
            this.classList.add('active');
            
            // 隐藏所有内容
            const tabContents = document.querySelectorAll('.spot-tab-content > div');
            tabContents.forEach(content => content.style.display = 'none');
            
            // 显示对应内容
            const tabId = this.getAttribute('data-tab');
            const activeContent = document.getElementById(tabId);
            if (activeContent) {
                activeContent.style.display = 'block';
            }
        });
    });
    
    // 打卡按钮
    const checkinBtn = document.querySelector('.checkin-btn');
    if (checkinBtn) {
        checkinBtn.addEventListener('click', function() {
            if (this.disabled) {
                alert('请到达点位50米范围内解锁打卡');
            } else {
                alert('打卡成功！获得电子纪念章');
                // 这里可以添加打卡逻辑
            }
        });
    }
    
    // 返回按钮
    const backBtn = document.querySelector('.spot-header-back');
    if (backBtn) {
        backBtn.addEventListener('click', function() {
            window.location.href = 'spacetime-map.html';
        });
    }
}

// 初始化登录功能
function initLogin() {
    const loginForm = document.querySelector('.login-form');
    if (!loginForm) return;
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const phone = document.querySelector('input[name="phone"]').value;
        const code = document.querySelector('input[name="code"]').value;
        
        if (phone && code) {
            // 模拟登录成功
            alert('登录成功！');
            // 生成用户ID（使用手机号作为用户ID）
            const userId = phone;
            // 设置登录状态
            localStorage.setItem('userLoggedIn', 'true');
            localStorage.setItem('userPhone', phone);
            localStorage.setItem('userId', userId);
            // 检查是否有重定向URL
            const redirectUrl = sessionStorage.getItem('redirectUrl');
            if (redirectUrl) {
                sessionStorage.removeItem('redirectUrl');
                window.location.href = redirectUrl;
            } else {
                window.location.href = 'personal-center.html';
            }
        } else {
            alert('请输入手机号和验证码');
        }
    });
    
    // 微信登录按钮
    const wechatLoginBtn = document.querySelector('.wechat-login');
    if (wechatLoginBtn) {
        wechatLoginBtn.addEventListener('click', function() {
            // 模拟微信登录
            alert('微信登录成功！');
            // 生成微信用户的唯一ID（使用时间戳）
            const userId = 'wechat_' + Date.now();
            // 设置登录状态
            localStorage.setItem('userLoggedIn', 'true');
            localStorage.setItem('userPhone', '微信用户');
            localStorage.setItem('userId', userId);
            // 检查是否有重定向URL
            const redirectUrl = sessionStorage.getItem('redirectUrl');
            if (redirectUrl) {
                sessionStorage.removeItem('redirectUrl');
                window.location.href = redirectUrl;
            } else {
                window.location.href = 'personal-center.html';
            }
        });
    }
}

// 初始化个人中心功能
function initPersonalCenter() {
    const functionItems = document.querySelectorAll('.function-item');
    functionItems.forEach(item => {
        item.addEventListener('click', function() {
            const title = this.querySelector('.function-item-title').textContent;
            switch(title) {
                case '我的学习报告':
                    window.location.href = 'learning-report.html';
                    break;
                case '我的收藏':
                    window.location.href = 'my-collection.html';
                    break;
                case '我的投稿':
                    window.location.href = 'my-contribution.html';
                    break;
                case '我的成就':
                    window.location.href = 'my-achievements.html';
                    break;
                case '设置与反馈':
                    window.location.href = 'settings.html';
                    break;
            }
        });
    });
}

// 页面跳转函数
function goToPage(page) {
    // 获取当前浏览历史
    let history = JSON.parse(sessionStorage.getItem('browseHistory') || '[]');
    console.log('跳转前浏览历史:', history);
    console.log('当前页面:', window.location.href);
    console.log('目标页面:', page);
    
    // 添加当前页面到历史记录
    if (window.location.href !== page) {
        history.push(window.location.href);
        // 限制历史记录长度，最多保存10个页面
        if (history.length > 10) {
            history = history.slice(-10);
        }
        sessionStorage.setItem('browseHistory', JSON.stringify(history));
        console.log('跳转后浏览历史:', history);
    }
    
    window.location.href = page;
}

// 跳转到登录页面
function goToLogin() {
    // 保存当前页面到sessionStorage，以便登录后返回
    sessionStorage.setItem('redirectUrl', window.location.href);
    window.location.href = 'login.html';
}

// 暴露goToPage函数到全局
window.goToPage = goToPage;

// 返回上一页
function goBack() {
    // 使用自己维护的浏览历史
    let history = JSON.parse(sessionStorage.getItem('browseHistory') || '[]');
    
    if (history.length > 0) {
        // 获取上一个页面
        const previousPage = history.pop();
        // 更新历史记录
        sessionStorage.setItem('browseHistory', JSON.stringify(history));
        // 跳转到上一个页面
        window.location.href = previousPage;
    } else {
        // 如果没有历史记录，返回首页
        window.location.href = 'index.html';
    }
}

// 检查是否在首页，控制返回按钮显示
function checkHomePage() {
    const backButtons = document.querySelectorAll('.back-button');
    if (backButtons.length === 0) return;
    
    const currentPath = window.location.pathname;
    const isHomePage = currentPath.endsWith('index.html') || 
                       currentPath === '/' || 
                       currentPath === '' ||
                       currentPath.endsWith('/');
    
    backButtons.forEach(backButton => {
        if (isHomePage) {
            // 在首页，隐藏返回按钮
            backButton.style.display = 'none';
            backButton.style.visibility = 'hidden';
        } else {
            // 不在首页，显示返回按钮
            backButton.style.display = 'block';
            backButton.style.visibility = 'visible';
        }
    });
}

// 显示提示信息
function showAlert(message) {
    alert(message);
}

// 模拟数据加载
function loadData(url, callback) {
    // 模拟网络请求
    setTimeout(() => {
        callback({ success: true, data: [] });
    }, 1000);
}

// 动画效果
function animateElement(element, className) {
    element.classList.add(className);
    setTimeout(() => {
        element.classList.remove(className);
    }, 500);
}

// 初始化返回按钮
function initBackButton() {
    const backButtons = document.querySelectorAll('.back-button');
    backButtons.forEach(button => {
        button.addEventListener('click', goBack);
    });
}

// 页面加载完成后执行
window.addEventListener('DOMContentLoaded', function() {
    // 初始化返回按钮
    initBackButton();
    // 检查是否在首页，控制返回按钮显示
    checkHomePage();
    // 检查登录状态
    checkLoginStatus();
    // 初始化评论功能
    initComments();
    // 初始化打卡功能
    initCheckin();
    // 初始化故事体验状态
    initStoryStatus();
});

// 检查登录状态
function checkLoginStatus() {
    const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
    const userPhone = localStorage.getItem('userPhone');
    
    // 更新登录按钮显示
    const loginButtons = document.querySelectorAll('.user-avatar');
    loginButtons.forEach(button => {
        if (isLoggedIn) {
            button.textContent = userPhone ? userPhone.substring(0, 3) + '****' + userPhone.substring(7) : '用户';
            button.onclick = function() {
                goToPage('personal-center.html');
            };
        } else {
            button.textContent = '登录';
            button.onclick = function() {
                goToPage('login.html');
            };
        }
    });
    
    // 更新个人中心页面
    if (window.location.pathname.includes('personal-center.html')) {
        updatePersonalCenter(isLoggedIn, userPhone);
    }
}

// 更新个人中心页面
function updatePersonalCenter(isLoggedIn, userPhone) {
    const personalCenter = document.querySelector('.personal-center');
    if (personalCenter) {
        if (isLoggedIn) {
            // 登录状态下更新数据卡片
            updatePersonalCenterData();
            
            // 显示已登录状态
            const userInfo = document.querySelector('.user-info');
            if (userInfo) {
                userInfo.innerHTML = `
                    <div class="user-avatar" style="width: 100px; height: 100px; border-radius: 50%; background-color: var(--primary-color); color: var(--white); display: flex; align-items: center; justify-content: center; font-size: 40px; margin: 0 auto 20px;">${userPhone ? userPhone.substring(0, 1) : '用'}</div>
                    <h2 style="text-align: center; margin-bottom: 10px;">${userPhone || '用户'}</h2>
                    <p style="text-align: center; color: var(--light-text); margin-bottom: 30px;">已登录</p>
                `;
            }
        } else {
            // 未登录状态下显示未登录状态
            const userInfo = document.querySelector('.user-info');
            if (userInfo) {
                userInfo.innerHTML = `
                    <div class="user-avatar" style="width: 100px; height: 100px; border-radius: 50%; background-color: #ccc; color: var(--text-color); display: flex; align-items: center; justify-content: center; font-size: 40px; margin: 0 auto 20px;">登</div>
                    <h2 style="text-align: center; margin-bottom: 10px;">未登录</h2>
                    <p style="text-align: center; color: var(--light-text); margin-bottom: 30px;">登录后查看个人信息</p>
                    <button class="login-btn" onclick="goToPage('login.html')" style="display: block; margin: 0 auto; padding: 10px 30px; background-color: var(--primary-color); color: var(--white); border: none; border-radius: 8px; cursor: pointer;">立即登录</button>
                `;
            }
            
            // 未登录状态下清空数据卡片
            const dataCards = document.querySelectorAll('.data-card-value');
            dataCards.forEach(card => {
                card.textContent = '0';
            });
        }
    }
}

// 更新个人中心数据
function updatePersonalCenterData() {
    // 获取用户ID
    const userId = localStorage.getItem('userId');
    if (!userId) return;
    
    // 获取体验数
    const experienceCount = parseInt(localStorage.getItem(`${userId}_experienceCount`) || '0');
    const experienceElement = document.getElementById('experienceCount');
    if (experienceElement) {
        experienceElement.textContent = experienceCount;
    }
    
    // 获取打卡数
    const checkinRecords = JSON.parse(localStorage.getItem(`${userId}_checkinRecords`) || '[]');
    const checkinCount = checkinRecords.length;
    const checkinElement = document.getElementById('checkinCount');
    if (checkinElement) {
        checkinElement.textContent = checkinCount;
    }
    
    // 获取成就数（根据体验数计算）
    let achievementCount = 0;
    if (experienceCount >= 1) achievementCount++;
    if (experienceCount >= 3) achievementCount++;
    if (experienceCount >= 5) achievementCount++;
    if (checkinCount >= 3) achievementCount++;
    if (checkinCount >= 7) achievementCount++;
    const achievementElement = document.getElementById('achievementCount');
    if (achievementElement) {
        achievementElement.textContent = achievementCount;
    }
}

// 初始化评论功能
function initComments() {
    const commentForms = document.querySelectorAll('textarea[placeholder="写下你的感悟..."]');
    commentForms.forEach(form => {
        const parent = form.parentElement;
        const submitBtn = parent.querySelector('button');
        if (submitBtn) {
            submitBtn.onclick = function() {
                const commentText = form.value.trim();
                if (!commentText) {
                    alert('请输入评论内容');
                    return;
                }
                
                // 检查登录状态
                const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
                if (!isLoggedIn) {
                    alert('请先登录');
                    goToLogin();
                    return;
                }
                
                // 模拟评论提交成功
                alert('评论发布成功！');
                form.value = '';
                
                // 模拟添加新评论
                const commentList = parent.nextElementSibling;
                if (commentList) {
                    const newComment = document.createElement('div');
                    newComment.className = 'comment-item';
                    newComment.style.cssText = 'background-color: var(--white); padding: 20px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); margin-bottom: 15px;';
                    newComment.innerHTML = `
                        <div class="comment-header" style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span style="font-weight: bold;">${localStorage.getItem('userPhone') || '用户'}</span>
                            <span style="font-size: 12px; color: var(--light-text);">${new Date().toLocaleString()}</span>
                        </div>
                        <p style="line-height: 1.4;">${commentText}</p>
                    `;
                    commentList.insertBefore(newComment, commentList.firstChild);
                }
            };
        }
    });
}

// 初始化打卡功能
function initCheckin() {
    // 结局页面的完成打卡按钮
    const endingCheckinBtns = document.querySelectorAll('.ending-actions .ending-btn');
    endingCheckinBtns.forEach(button => {
        if (button.textContent.includes('完成打卡')) {
            // 检查登录状态
            const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
            if (isLoggedIn) {
                // 获取用户ID
                const userId = localStorage.getItem('userId');
                if (userId) {
                    // 检查是否已经打卡
                    const storyId = getCurrentStoryId();
                    const checkedStories = JSON.parse(localStorage.getItem(`${userId}_checkedStories`) || '[]');
                    if (checkedStories.includes(storyId)) {
                        button.innerHTML = '✓ 已打卡';
                        button.style.backgroundColor = '#28a745';
                        button.disabled = true;
                    }
                }
            }
            
            button.onclick = function() {
                // 检查登录状态
                const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
                if (!isLoggedIn) {
                    alert('请先登录');
                    goToLogin();
                    return;
                }
                
                // 获取用户ID
                const userId = localStorage.getItem('userId');
                if (!userId) return;
                
                // 检查是否已经打卡
                const storyId = getCurrentStoryId();
                const checkedStories = JSON.parse(localStorage.getItem(`${userId}_checkedStories`) || '[]');
                if (checkedStories.includes(storyId)) {
                    alert('您已经打卡过了！');
                    return;
                }
                
                // 标记为已打卡
                checkedStories.push(storyId);
                localStorage.setItem(`${userId}_checkedStories`, JSON.stringify(checkedStories));
                
                // 更新体验数
                updateExperienceCount();
                
                // 更新按钮状态
                this.innerHTML = '✓ 已打卡';
                this.style.backgroundColor = '#28a745';
                this.disabled = true;
                
                alert('打卡成功！体验数+1');
            };
        }
    });
    
    // 故事详情页的完成打卡按钮
    const storyCheckinBtns = document.querySelectorAll('.story-footer-btn');
    storyCheckinBtns.forEach(button => {
        if (button.textContent.includes('完成打卡')) {
            // 检查登录状态
            const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
            if (isLoggedIn) {
                // 获取用户ID
                const userId = localStorage.getItem('userId');
                if (userId) {
                    // 检查是否已经打卡
                    const storyId = getCurrentStoryId();
                    const checkedStories = JSON.parse(localStorage.getItem(`${userId}_checkedStories`) || '[]');
                    if (checkedStories.includes(storyId)) {
                        button.innerHTML = '<span style="font-size: 20px;">✓</span><span style="font-size: 12px; margin-top: 5px;">已打卡</span>';
                        button.style.backgroundColor = '#28a745';
                        button.disabled = true;
                    }
                }
            }
            
            button.onclick = function() {
                // 检查登录状态
                const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
                if (!isLoggedIn) {
                    alert('请先登录');
                    goToLogin();
                    return;
                }
                
                // 获取用户ID
                const userId = localStorage.getItem('userId');
                if (!userId) return;
                
                // 检查是否已经打卡
                const storyId = getCurrentStoryId();
                const checkedStories = JSON.parse(localStorage.getItem(`${userId}_checkedStories`) || '[]');
                if (checkedStories.includes(storyId)) {
                    alert('您已经打卡过了！');
                    return;
                }
                
                // 标记为已打卡
                checkedStories.push(storyId);
                localStorage.setItem(`${userId}_checkedStories`, JSON.stringify(checkedStories));
                
                // 更新体验数
                updateExperienceCount();
                
                // 更新按钮状态
                this.innerHTML = '<span style="font-size: 20px;">✓</span><span style="font-size: 12px; margin-top: 5px;">已打卡</span>';
                this.style.backgroundColor = '#28a745';
                this.disabled = true;
                
                alert('打卡成功！体验数+1');
            };
        }
    });
}

// 获取当前故事ID
function getCurrentStoryId() {
    const path = window.location.pathname;
    if (path.includes('ending-a.html')) return 'ending-a';
    if (path.includes('ending-b.html')) return 'ending-b';
    if (path.includes('story-detail.html')) {
        // 从URL参数或页面内容获取故事ID
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('id') || 'story-1';
    }
    return 'default';
}

// 更新体验数
function updateExperienceCount() {
    // 获取用户ID
    const userId = localStorage.getItem('userId');
    if (!userId) return;
    
    let experienceCount = parseInt(localStorage.getItem(`${userId}_experienceCount`) || '0');
    experienceCount++;
    localStorage.setItem(`${userId}_experienceCount`, experienceCount.toString());
    
    // 同时更新打卡记录
    const checkinRecords = JSON.parse(localStorage.getItem(`${userId}_checkinRecords`) || '[]');
    const today = new Date().toDateString();
    const todayChecked = checkinRecords.some(record => record.date === today);
    if (!todayChecked) {
        checkinRecords.push({ date: today, type: '故事打卡' });
        localStorage.setItem(`${userId}_checkinRecords`, JSON.stringify(checkinRecords));
    }
}

// 更新打卡记录
function updateCheckinRecord() {
    // 获取用户ID
    const userId = localStorage.getItem('userId');
    if (!userId) return;
    
    // 模拟打卡记录存储
    const checkinRecords = JSON.parse(localStorage.getItem(`${userId}_checkinRecords`) || '[]');
    const today = new Date().toDateString();
    
    // 检查今天是否已经打卡
    const todayChecked = checkinRecords.some(record => record.date === today);
    if (!todayChecked) {
        checkinRecords.push({ date: today, type: '故事打卡' });
        localStorage.setItem(`${userId}_checkinRecords`, JSON.stringify(checkinRecords));
    }
}

// 初始化故事体验状态
function initStoryStatus() {
    const storyStatuses = document.querySelectorAll('.story-card-status');
    storyStatuses.forEach(storyStatus => {
        // 检查登录状态
        const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
        
        if (isLoggedIn) {
            // 获取用户ID
            const userId = localStorage.getItem('userId');
            if (!userId) return;
            
            // 登录状态下检查是否已经体验过
            const checkedStories = JSON.parse(localStorage.getItem(`${userId}_checkedStories`) || '[]');
            const storyId = storyStatus.dataset.storyId || getCurrentStoryId();
            const hasExperienced = checkedStories.includes(storyId);
            
            if (hasExperienced) {
                // 更新为已体验状态
                storyStatus.textContent = '已体验';
                storyStatus.className = 'story-card-status status-experienced';
                storyStatus.style.backgroundColor = '#e8f5e8';
                storyStatus.style.color = '#2e7d32';
            } else {
                // 更新为未体验状态
                storyStatus.textContent = '未体验';
                storyStatus.className = 'story-card-status status-unexperienced';
                storyStatus.style.backgroundColor = '#e3f2fd';
                storyStatus.style.color = '#1976d2';
            }
        } else {
            // 未登录状态下显示未体验
            storyStatus.textContent = '未体验';
            storyStatus.className = 'story-card-status status-unexperienced';
            storyStatus.style.backgroundColor = '#e3f2fd';
            storyStatus.style.color = '#1976d2';
        }
    });
}

// 显示内容纠错模态框
function showFeedbackModal() {
    // 检查登录状态
    const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
    if (!isLoggedIn) {
        alert('请先登录');
        goToLogin();
        return;
    }
    
    const modal = document.getElementById('feedbackModal');
    if (modal) {
        modal.style.display = 'block';
    }
}

// 关闭内容纠错模态框
function closeFeedbackModal() {
    const modal = document.getElementById('feedbackModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// 提交内容纠错表单
document.addEventListener('DOMContentLoaded', function() {
    const feedbackForm = document.getElementById('feedbackForm');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const feedbackType = document.getElementById('feedbackType').value;
            const feedbackContent = document.getElementById('feedbackContent').value;
            const feedbackContact = document.getElementById('feedbackContact').value;
            
            // 这里可以添加表单验证逻辑
            if (!feedbackContent) {
                alert('请详细描述您发现的问题');
                return;
            }
            
            // 模拟提交成功
            alert('感谢您的反馈，我们会尽快处理！');
            closeFeedbackModal();
            
            // 重置表单
            feedbackForm.reset();
        });
    }
    
    // 关闭按钮点击事件
    const closeBtn = document.querySelector('.close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeFeedbackModal);
    }
    
    // 点击模态框外部关闭
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('feedbackModal');
        if (e.target == modal) {
            closeFeedbackModal();
        }
    });
});

// 内容纠错按钮拖动功能
document.addEventListener('DOMContentLoaded', function() {
    const feedbackBtn = document.querySelector('.feedback-btn');
    if (feedbackBtn) {
        let isDragging = false;
        let offsetX, offsetY;

        feedbackBtn.addEventListener('mousedown', function(e) {
            isDragging = true;
            offsetX = e.clientX - feedbackBtn.getBoundingClientRect().left;
            offsetY = e.clientY - feedbackBtn.getBoundingClientRect().top;
        });

        document.addEventListener('mousemove', function(e) {
            if (!isDragging) return;
            e.preventDefault();
            const x = e.clientX - offsetX;
            const y = e.clientY - offsetY;
            
            // 限制按钮在视口内
            const viewportWidth = window.innerWidth;
            const viewportHeight = window.innerHeight;
            const btnWidth = feedbackBtn.offsetWidth;
            const btnHeight = feedbackBtn.offsetHeight;
            
            const boundedX = Math.max(0, Math.min(x, viewportWidth - btnWidth));
            const boundedY = Math.max(0, Math.min(y, viewportHeight - btnHeight));
            
            feedbackBtn.style.left = boundedX + 'px';
            feedbackBtn.style.top = boundedY + 'px';
            feedbackBtn.style.right = 'auto';
            feedbackBtn.style.bottom = 'auto';
        });

        document.addEventListener('mouseup', function() {
            isDragging = false;
        });
    }
});

// 标签页切换功能
function showTab(tabId) {
    // 隐藏所有标签页内容
    const tabContents = document.querySelectorAll('.content-grid');
    tabContents.forEach(content => {
        content.style.display = 'none';
    });
    
    // 显示指定的标签页内容
    const selectedTab = document.getElementById(tabId);
    if (selectedTab) {
        selectedTab.style.display = 'grid';
    }
    
    // 更新标签按钮的活动状态
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.classList.remove('active');
    });
    
    // 找到当前点击的按钮并添加活动状态
    tabBtns.forEach(btn => {
        if (btn.onclick.toString().includes(`showTab('${tabId}')`)) {
            btn.classList.add('active');
        }
    });
}

// 暴露showTab函数到全局
window.showTab = showTab;

// 检查登录状态函数
function checkLogin(action) {
    const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
    if (!isLoggedIn) {
        alert('请先登录');
        goToLogin();
        return;
    }
    
    // 根据操作类型执行不同的操作
    switch(action) {
        case 'volunteer':
            alert('感谢您的志愿精神！我们会尽快与您联系。');
            break;
        case 'donate':
            alert('感谢您的慷慨捐赠！我们会将您的爱心用于公益事业。');
            break;
        default:
            break;
    }
}

// 暴露checkLogin函数到全局
window.checkLogin = checkLogin;

// 暴露goToLogin函数到全局
window.goToLogin = goToLogin;

// 检查登录状态并跳转到指定页面
function checkLoginAndGo(page) {
    const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
    if (!isLoggedIn) {
        alert('请先登录');
        goToLogin();
        return;
    }
    goToPage(page);
}

// 暴露checkLoginAndGo函数到全局
window.checkLoginAndGo = checkLoginAndGo;
