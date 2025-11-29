// Waste Management Archive System - Main JavaScript
// SCP风格简约版本 - 专注于核心功能

class WasteArchiveSystem {
    constructor() {
        // 初始化系统状态
        this.currentDoc = 'intake'; 
        this.tooltip = null;
        
        this.init();
    }

    /**
     * 初始化系统
     */
    init() {
        this.setupEventListeners();
        this.updateTimeline();
        this.updateDocumentEffects();
    }

    /**
     * 事件监听器
     * 导航标签、高亮文本和键盘快捷键
     */
    setupEventListeners() {
        // 导航标签点击
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                const docId = e.target.dataset.doc;
                this.switchDocument(docId);
            });
        });

        // 高亮文本交互
        document.querySelectorAll('.highlight').forEach(highlight => {
            highlight.addEventListener('mouseenter', (e) => {
                this.showHighlightInfo(e.target);
            });
            
            highlight.addEventListener('mouseleave', () => {
                this.hideHighlightInfo();
            });
        });

        // 图像点击
        const cctvImage = document.querySelector('.cctv-image');
        if (cctvImage) {
            cctvImage.addEventListener('click', () => {
                this.enlargeCCTV();
            });
        }

        // 键盘快捷键
        document.addEventListener('keydown', (e) => {
            // 数字键1-3切换文档
            if (e.key === '1') this.switchDocument('intake');
            if (e.key === '2') this.switchDocument('cctv');
            if (e.key === '3') this.switchDocument('report');
            
            // ESC键关闭放大图像
            if (e.key === 'Escape') {
                this.closeEnlargedCCTV();
            }
        });
    }

    /**
     * 切换显示的文档
     * @param {string} docId - 要切换到的文档ID
     */
    switchDocument(docId) {
        // 如果点击当前文档，不做任何操作
        if (this.currentDoc === docId) return;

        // 更新导航标签状态
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector(`[data-doc="${docId}"]`).classList.add('active');

        // 执行文档切换动画
        this.animateDocumentSwitch(docId);
        
        // 更新当前文档ID
        this.currentDoc = docId;
        
        // 更新相关组件状态
        this.updateTimeline();
        this.updateDocumentEffects();
    }

    /**
     * 执行文档切换动画
     * @param {string} newDocId - 新文档的ID
     */
    animateDocumentSwitch(newDocId) {
        const currentDoc = document.querySelector('.document.active');
        const newDoc = document.getElementById(newDocId);

        // 淡出当前文档
        currentDoc.style.opacity = '0';
        currentDoc.style.transform = 'translateY(-20px)';

        // 延迟后切换文档并淡入新文档
        setTimeout(() => {
            currentDoc.classList.remove('active');
            newDoc.classList.add('active');
            
            // 重置新文档样式并执行淡入动画
            setTimeout(() => {
                newDoc.style.opacity = '1';
                newDoc.style.transform = 'translateY(0)';
            }, 50);
        }, 250);
    }

    /**
     * 更新处理时间线进度
     * 根据当前文档显示不同的进度
     */
    updateTimeline() {
        const progress = document.getElementById('timeline-progress');
        let percentage = 0;

        // 根据文档类型设置进度百分比
        switch(this.currentDoc) {
            case 'intake':
                percentage = 15; // 接收阶段
                break;
            case 'cctv':
                percentage = 60; // 处理阶段
                break;
            case 'report':
                percentage = 100; // 完成阶段
                break;
        }

        // 应用进度动画
        progress.style.width = percentage + '%';
    }

    /**
     * 更新文档特定效果
     * 可以在这里添加文档特定的视觉处理
     */
    updateDocumentEffects() {
        // 这里可以添加文档特定的效果
        // 例如：不同的边框颜色、背景色调等
        const documents = document.querySelectorAll('.document');
        documents.forEach(doc => {
            if (doc.classList.contains('active')) {
                // 添加一个微妙的视觉效果表示当前文档
                doc.style.boxShadow = '0 0 5px rgba(0,0,0,0.1)';
            } else {
                doc.style.boxShadow = 'none';
            }
        });
    }

    /**
     * 放大显示图像
     * 创建模态框显示放大的图像
     */
    enlargeCCTV() {
        // 创建模态框背景
        const modal = document.createElement('div');
        modal.className = 'cctv-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.95);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            cursor: pointer;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;

        // 创建放大图像元素
        const enlargedImg = document.createElement('img');
        enlargedImg.src = document.querySelector('.cctv-image').src;
        enlargedImg.style.cssText = `
            max-width: 90%;
            max-height: 90%;
            border: 2px solid #FFFFFF;
            box-shadow: 0 0 30px rgba(255, 255, 255, 0.3);
            cursor: default;
        `;

        // 添加图像到模态框
        modal.appendChild(enlargedImg);
        document.body.appendChild(modal);

        // 点击模态框背景关闭
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeEnlargedCCTV();
            }
        });

        // 点击放大图像不关闭
        enlargedImg.addEventListener('click', (e) => {
            e.stopPropagation();
        });

        // 动画显示模态框
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 10);

        // 存储模态框引用
        this.currentModal = modal;
    }

    /**
     * 关闭放大的图像
     */
    closeEnlargedCCTV() {
        if (this.currentModal) {
            this.currentModal.style.opacity = '0';
            setTimeout(() => {
                if (this.currentModal.parentNode) {
                    document.body.removeChild(this.currentModal);
                }
                this.currentModal = null;
            }, 300);
        }
    }

    /**
     * 显示高亮文本的详细信息
     * @param {HTMLElement} element - 要高亮显示的元素
     */
    showHighlightInfo(element) {
        // 如果已存在工具提示，先移除
        this.hideHighlightInfo();

        // 创建工具提示元素
        const tooltip = document.createElement('div');
        tooltip.className = 'highlight-tooltip';
        tooltip.style.cssText = `
            position: absolute;
            background: #000000;
            color: #FFFFFF;
            padding: 8px 12px;
            font-size: 12px;
            border-radius: 4px;
            z-index: 1000;
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.3s ease;
            max-width: 300px;
            line-height: 1.4;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
        `;

        // 根据文本内容获取工具提示信息
        const text = element.textContent;
        let tooltipText = '';
        
        if (text.includes('06:17')) {
            tooltipText = 'Intake completed at Northgate Transfer Station. Item logged into central tracking database.';
        } else if (text.includes('THERMAL RECOVERY')) {
            tooltipText = 'Waste-to-energy conversion process. Item routed for thermal processing and energy recovery.';
        } else if (text.includes('865°C')) {
            tooltipText = 'Optimal combustion temperature achieved. Furnace operating within nominal parameters.';
        } else if (text.includes('0.00015 kWh')) {
            tooltipText = 'Energy recovery equivalent to 0.15 watt-hours. Minimal energy contribution due to small mass.';
        }

        // 如果有工具提示文本，显示工具提示
        if (tooltipText) {
            tooltip.textContent = tooltipText;
            document.body.appendChild(tooltip);
            this.tooltip = tooltip;

            // 计算工具提示位置
            const rect = element.getBoundingClientRect();
            const tooltipWidth = tooltip.offsetWidth;
            const tooltipHeight = tooltip.offsetHeight;
            
            // 确保工具提示不超出视窗
            let left = rect.left;
            let top = rect.top - tooltipHeight - 10;
            
            // 边界检查
            if (left + tooltipWidth > window.innerWidth) {
                left = window.innerWidth - tooltipWidth - 10;
            }
            if (top < 0) {
                top = rect.bottom + 10;
            }

            tooltip.style.left = left + 'px';
            tooltip.style.top = top + 'px';

            // 动画显示工具提示
            setTimeout(() => {
                tooltip.style.opacity = '1';
            }, 10);
        }
    }

    /**
     * 隐藏高亮文本的工具提示
     */
    hideHighlightInfo() {
        if (this.tooltip) {
            this.tooltip.style.opacity = '0';
            setTimeout(() => {
                if (this.tooltip.parentNode) {
                    document.body.removeChild(this.tooltip);
                }
                this.tooltip = null;
            }, 300);
        }
    }
}

// 页面加载完成后初始化系统
document.addEventListener('DOMContentLoaded', () => {
    new WasteArchiveSystem();
});

// 添加一些额外的视觉效果和交互增强
document.addEventListener('DOMContentLoaded', () => {
    // 为字段标签添加微妙的悬停效果
    document.querySelectorAll('.field-label').forEach(label => {
        label.addEventListener('mouseenter', function() {
            this.style.color = '#DC2626';
            this.style.transition = 'color 0.2s ease';
        });
        
        label.addEventListener('mouseleave', function() {
            this.style.color = '#000000';
        });
    });

    // 为文档容器添加焦点效果
    document.querySelectorAll('.document').forEach(doc => {
        doc.addEventListener('transitionend', function() {
            if (this.classList.contains('active')) {
                this.style.outline = '1px solid transparent';
            }
        });
    });

    // 添加页面加载完成后的视觉反馈
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// 页面可见性变化时的处理
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // 页面隐藏时暂停动画
        document.querySelectorAll('.document').forEach(doc => {
            doc.style.animationPlayState = 'paused';
        });
    } else {
        // 页面显示时恢复动画
        document.querySelectorAll('.document').forEach(doc => {
            doc.style.animationPlayState = 'running';
        });
    }
});