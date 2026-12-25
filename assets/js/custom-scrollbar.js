(function() {
    'use strict';

    function clamp(value) {
        return Math.min(1, Math.max(0, value));
    }

    function CustomScrollbar(element, options) {
        this.element = element;
        this.options = options || {};
        this.isVertical = this.options.vertical || false;
        this.isDragging = false;
        this.activePointerId = null;
        this.ticking = false;
        this.startPos = 0;
        this.startScroll = 0;
        this.init();
    }

    CustomScrollbar.prototype.init = function() {
        if (this.isVertical) {
            this.initVertical();
        } else {
            this.initHorizontal();
        }
    };

    CustomScrollbar.prototype.scheduleUpdate = function() {
        var self = this;
        if (this.ticking) return;
        this.ticking = true;
        requestAnimationFrame(function() {
            self.ticking = false;
            self.updateThumb();
        });
    };

    CustomScrollbar.prototype.initHorizontal = function() {
        var self = this;
        this.element.style.overflowX = 'auto';
        this.element.style.scrollbarWidth = 'none';
        this.element.style.msOverflowStyle = 'none';

        this.wrapper = document.createElement('div');
        this.wrapper.className = 'custom-scrollbar-wrapper';
        this.wrapper.style.cssText = 'position:relative;display:block;';

        this.element.parentNode.insertBefore(this.wrapper, this.element);
        this.wrapper.appendChild(this.element);

        this.track = document.createElement('div');
        this.track.className = 'custom-scrollbar-track';
        this.track.style.cssText = [
            'position: absolute;',
            'bottom: 0;',
            'left: 0;',
            'right: 0;',
            'height: 6px;',
            'cursor: default;',
            'touch-action: none;'
        ].join(' ');

        this.thumb = document.createElement('div');
        this.thumb.className = 'custom-scrollbar-thumb';
        this.thumb.style.cssText = [
            'position: absolute;',
            'top: 0;',
            'left: 0;',
            'height: 100%;',
            'min-width: 30px;',
            'cursor: default;',
            'touch-action: none;'
        ].join(' ');

        this.track.appendChild(this.thumb);
        this.wrapper.appendChild(this.track);

        this.bindEvents();
        this.updateThumb();

        if (window.ResizeObserver) {
            this.resizeObserver = new ResizeObserver(function() {
                self.updateThumb();
            });
            this.resizeObserver.observe(this.wrapper);
        }
    };

    CustomScrollbar.prototype.initVertical = function() {
        this.track = document.createElement('div');
        this.track.className = 'page-scrollbar-track';
        this.track.id = 'page-scrollbar-track';
        this.track.style.touchAction = 'none';

        this.thumb = document.createElement('div');
        this.thumb.className = 'page-scrollbar-thumb';
        this.thumb.id = 'page-scrollbar-thumb';
        this.thumb.style.touchAction = 'none';

        this.track.appendChild(this.thumb);
        document.body.appendChild(this.track);

        this.bindVerticalEvents();
        this.updateVerticalThumb();
    };

    CustomScrollbar.prototype.bindThumbDrag = function() {
        var self = this;

        this.thumb.addEventListener('pointerdown', function(e) {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            e.preventDefault();
            self.isDragging = true;
            self.activePointerId = e.pointerId;
            self.startPos = self.isVertical ? e.clientY : e.clientX;
            self.startScroll = self.isVertical
                ? (window.scrollY || window.pageYOffset || document.documentElement.scrollTop)
                : self.element.scrollLeft;
            try {
                self.thumb.setPointerCapture(e.pointerId);
            } catch (err) {
                // 指针已失效时忽略，后续 move 事件不会走拖动逻辑
            }
        });

        this.thumb.addEventListener('pointermove', function(e) {
            if (!self.isDragging || e.pointerId !== self.activePointerId) return;
            e.preventDefault();
            self.onDrag(self.isVertical ? e.clientY : e.clientX);
        });

        function endDrag(e) {
            if (e.pointerId !== self.activePointerId) return;
            self.isDragging = false;
            self.activePointerId = null;
            if (self.thumb.hasPointerCapture && self.thumb.hasPointerCapture(e.pointerId)) {
                self.thumb.releasePointerCapture(e.pointerId);
            }
        }

        this.thumb.addEventListener('pointerup', endDrag);
        this.thumb.addEventListener('pointercancel', endDrag);
        this.thumb.addEventListener('lostpointercapture', function(e) {
            if (e.pointerId !== self.activePointerId) return;
            self.isDragging = false;
            self.activePointerId = null;
        });
    };

    CustomScrollbar.prototype.bindTrackClick = function() {
        var self = this;

        this.track.addEventListener('pointerdown', function(e) {
            if (e.target === self.thumb) return;
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            e.preventDefault();
            var rect = self.track.getBoundingClientRect();
            if (self.isVertical) {
                var ratio = clamp((e.clientY - rect.top) / rect.height);
                var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
                window.scrollTo(0, ratio * maxScroll);
            } else {
                var ratioX = clamp((e.clientX - rect.left) / rect.width);
                var maxScrollX = self.element.scrollWidth - self.element.clientWidth;
                self.element.scrollLeft = ratioX * maxScrollX;
            }
        });
    };

    CustomScrollbar.prototype.bindEvents = function() {
        var self = this;

        this.element.addEventListener('scroll', function() {
            self.scheduleUpdate();
        }, { passive: true });

        this.bindThumbDrag();
        this.bindTrackClick();
    };

    CustomScrollbar.prototype.bindVerticalEvents = function() {
        var self = this;

        window.addEventListener('scroll', function() {
            self.scheduleUpdate();
        }, { passive: true });

        window.addEventListener('resize', function() {
            self.scheduleUpdate();
        }, { passive: true });

        this.bindThumbDrag();
        this.bindTrackClick();
    };

    CustomScrollbar.prototype.onDrag = function(clientPos) {
        if (this.isVertical) {
            var deltaY = clientPos - this.startPos;
            var trackHeight = window.innerHeight;
            var thumbHeight = parseInt(this.thumb.style.height, 10) || 30;
            var maxThumbPos = trackHeight - thumbHeight;
            if (maxThumbPos <= 0) return;
            var ratio = deltaY / maxThumbPos;
            var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            window.scrollTo(0, this.startScroll + ratio * maxScroll);
        } else {
            var deltaX = clientPos - this.startPos;
            var thumbWidth = parseInt(this.thumb.style.width, 10) || 30;
            var maxThumbPosX = this.track.clientWidth - thumbWidth;
            if (maxThumbPosX <= 0) return;
            var ratioX = deltaX / maxThumbPosX;
            var maxScrollX = this.element.scrollWidth - this.element.clientWidth;
            this.element.scrollLeft = this.startScroll + ratioX * maxScrollX;
        }
    };

    CustomScrollbar.prototype.updateThumb = function() {
        if (this.isVertical) {
            this.updateVerticalThumb();
        } else {
            this.updateHorizontalThumb();
        }
    };

    CustomScrollbar.prototype.updateHorizontalThumb = function() {
        var scrollWidth = this.element.scrollWidth;
        var clientWidth = this.element.clientWidth;
        var scrollLeft = this.element.scrollLeft;

        if (scrollWidth <= clientWidth) {
            this.track.style.display = 'none';
            this.thumb.style.width = '0';
            return;
        }

        this.track.style.display = 'block';

        var ratio = clientWidth / scrollWidth;
        var thumbWidth = Math.max(ratio * this.track.clientWidth, 30);
        this.thumb.style.width = thumbWidth + 'px';

        var maxScroll = scrollWidth - clientWidth;
        var scrollRatio = maxScroll > 0 ? scrollLeft / maxScroll : 0;
        var maxThumbPos = this.track.clientWidth - thumbWidth;
        this.thumb.style.left = (scrollRatio * maxThumbPos) + 'px';
    };

    CustomScrollbar.prototype.updateVerticalThumb = function() {
        var scrollHeight = document.documentElement.scrollHeight;
        var clientHeight = window.innerHeight;
        var scrollTop = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;

        if (scrollHeight <= clientHeight) {
            this.track.style.display = 'none';
            this.thumb.style.height = '0';
            return;
        }

        this.track.style.display = 'block';
        var ratio = clientHeight / scrollHeight;
        var trackHeight = window.innerHeight;
        var thumbHeight = Math.max(ratio * trackHeight, 30);
        this.thumb.style.height = thumbHeight + 'px';

        var maxScroll = scrollHeight - clientHeight;
        var scrollRatio = maxScroll > 0 ? scrollTop / maxScroll : 0;
        var maxThumbPos = trackHeight - thumbHeight;
        this.thumb.style.top = (scrollRatio * maxThumbPos) + 'px';
    };

    function initCustomScrollbars() {
        var codeBlocks = document.querySelectorAll('.content pre');

        codeBlocks.forEach(function(pre) {
            if (pre._customScrollbar) return;
            pre._customScrollbar = new CustomScrollbar(pre);
        });

        if (!window._pageScrollbar) {
            window._pageScrollbar = new CustomScrollbar(document.documentElement, { vertical: true });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCustomScrollbars);
    } else {
        initCustomScrollbars();
    }
})();
