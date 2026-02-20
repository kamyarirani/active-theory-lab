"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';

// مجموعه‌ای از کاراکترها که برای حالت رمزگذاری استفاده می‌شوند
const CHARS = '01';

interface ScrambleTextProps {
  children: string;
  isActive: boolean;
  className?: string;
  duration?: number; // مدت زمان کل انیمیشن به میلی‌ثانیه (پیش‌فرض 1000)
  scrambleSpeed?: number; // سرعت تغییر کاراکترها به میلی‌ثانیه (پیش‌فرض 50)
}

export const ScrambleText: React.FC<ScrambleTextProps> = ({
  children: targetText,
  isActive,
  className = "",
  duration = 1000,
  scrambleSpeed = 50,
}) => {
  // متنی که در لحظه نمایش داده می‌شود
  const [displayText, setDisplayText] = useState(targetText);
  
  // استفاده از رفرنس برای مقادیری که نباید باعث رندر مجدد شوند
  const frameId = useRef<number>(0);
  const startTime = useRef<number>(0);
  const isAnimating = useRef<boolean>(false);

  // تابعی برای تولید یک کاراکتر تصادفی
  const randomChar = useCallback(() => {
    return CHARS[Math.floor(Math.random() * CHARS.length)];
  }, []);

  // تابع اصلی انیمیشن که در هر فریم اجرا می‌شود
  const animate = useCallback((timestamp: number) => {
    if (!startTime.current) startTime.current = timestamp;
    const elapsed = timestamp - startTime.current;
    const progress = Math.min(elapsed / duration, 1); // عددی بین 0 تا 1

    // تعداد کاراکترهایی که باید در این لحظه صحیح نمایش داده شوند
    // ما از یک تابع توان‌دار استفاده می‌کنیم تا سرعت آشکار شدن در انتها بیشتر شود (طبیعی‌تر)
    const charsToReveal = Math.floor(Math.pow(progress, 3) * targetText.length);

    const newText = targetText
      .split('')
      .map((char, index) => {
        // اگر کاراکتر فاصله خالی است، تغییرش نده
        if (char === ' ') return ' ';
        
        // اگر ایندکس کاراکتر کمتر از تعداد کاراکترهای آشکار شده است، حرف اصلی را نشان بده
        if (index < charsToReveal) {
          return char;
        }
        
        // در غیر این صورت، یک کاراکتر تصادفی نشان بده
        return randomChar();
      })
      .join('');

    setDisplayText(newText);

    // اگر هنوز به پایان نرسیده‌ایم، فریم بعدی را درخواست کن
    if (progress < 1 && isActive) {
      // سرعت آپدیت را کنترل می‌کنیم تا خیلی سریع نباشد (بهینه‌سازی پرفورمنس)
      setTimeout(() => {
        if (isAnimating.current) {
            frameId.current = requestAnimationFrame(animate);
        }
      }, scrambleSpeed);
    } else {
      // پایان انیمیشن، اطمینان از نمایش متن نهایی
      setDisplayText(targetText);
      isAnimating.current = false;
    }
  }, [isActive, targetText, duration, scrambleSpeed, randomChar]);


  useEffect(() => {
    if (isActive) {
      // شروع انیمیشن
      isAnimating.current = true;
      startTime.current = 0;
      frameId.current = requestAnimationFrame(animate);
    } else {
      // اگر غیرفعال شد، انیمیشن متوقف شود و متن به حالت اولیه برگردد (یا مخفی شود)
      isAnimating.current = false;
      if (frameId.current) {
        cancelAnimationFrame(frameId.current);
      }
      // وقتی غیرفعال است، می‌توانیم متن را خالی یا متن اصلی نشان دهیم.
      // برای این افکت، نشان دادن متن اصلی بهتر است که با opacity محو شود.
      setDisplayText(targetText); 
    }

    return () => {
      // پاکسازی هنگام unmount
      isAnimating.current = false;
      if (frameId.current) {
        cancelAnimationFrame(frameId.current);
      }
    };
  }, [isActive, animate, targetText]);

  // استفاده از فونت monospace برای اینکه عرض کاراکترها هنگام تغییر ثابت بماند و متن نپرد
  return (
    <span className={`inline-block font-mono ${className}`}>
      {displayText}
    </span>
  );
};