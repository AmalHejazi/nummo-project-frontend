<template>
  <div class="min-h-screen flex flex-col">
    <!-- القسم الرئيسي Hero Section -->
    <section class="py-16 md:py-24 px-6 max-w-6xl mx-auto text-center flex flex-col items-center">
      <div class="inline-flex items-center gap-2 px-4 py-2 bg-numo-secondary/15 text-numo-secondary rounded-full font-bold text-sm mb-6 animate-pulse">
        <span>🌱</span>
        <span>منصة عائلية ومدرسية لبناء العادات الطيبة</span>
      </div>

      <h1 class="text-4xl md:text-6xl font-black text-gray-900 leading-tight md:leading-snug max-w-4xl mb-6">
        نرافق أبناءنا في رحلة التعلّم والنموّ
        <span class="text-numo-primary block mt-2">بأسلوب المرافقة.. لا المراقبة</span>
      </h1>

      <p class="text-lg md:text-xl text-gray-600 max-w-2xl mb-10 leading-relaxed">
        منظومة ذكية تجمع البيت والمدرسة؛ لتنظيم المهام الدراسية والمنزلية، وتحفيز الأبناء بالنقاط والمكافآت، وفهم مشاعرهم دون إطلاق أحكام.
      </p>

      <div class="flex flex-wrap items-center justify-center gap-4">
        <BaseButton variant="primary" size="lg" icon="🚀" @click="$router.push('/login')">
          ابدأ الاستخدام الآن
        </BaseButton>
        <BaseButton variant="outline" size="lg" icon="👀" @click="exploreAsGuest">
          تصفح المنصة كزائر
        </BaseButton>
      </div>

      <!-- تنبيه فلسفة المنصة (مذكور بنص الـ SRS بند 10) -->
      <div class="mt-8 bg-amber-50 border border-amber-200/60 rounded-2xl p-4 text-xs text-amber-800 max-w-xl">
        💡 <strong>ملاحظة للمربين:</strong> المؤشرات والتقارير في «نمو» صُممت لتكون أدوات لفتح الحوار الإيجابي وبناء التقارب بين الأهل والأبناء، وليست تشخيصاً نفسياً.
      </div>
    </section>

    <!-- مميزات المنصة (Feature Highlights) -->
    <section class="py-12 bg-white/60 border-t border-b border-numo-border/50 px-6">
      <div class="max-w-6xl mx-auto">
        <h2 class="text-2xl md:text-3xl font-extrabold text-center text-gray-900 mb-12">
          ماذا تقدم منصة «نُمو» لعائلتك ومدرستك؟
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <BaseCard hover padding="lg">
            <div class="w-14 h-14 rounded-2xl bg-numo-primary/15 flex items-center justify-center text-3xl mb-4">
              🎯
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-2">فصل المهام والخصوصية</h3>
            <p class="text-sm text-gray-600 leading-relaxed">
              المعلم يدير المهام التعليمية، والأهل يديرون المهام المنزلية. خصوصية تامة لكل طرف مع ربط آمن عبر رمز مخصص للطالب.
            </p>
          </BaseCard>

          <BaseCard hover padding="lg">
            <div class="w-14 h-14 rounded-2xl bg-numo-accent/40 flex items-center justify-center text-3xl mb-4">
              ⭐
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-2">تحفيز مستمر وهدف عائلي</h3>
            <p class="text-sm text-gray-600 leading-relaxed">
              نقاط وشارات لاستبدالها بمكافآت محفزة، مع هدف عائلي مشترك يجمع إنجاز الإخوة لتعزيز روح التعاون بدلاً من التنافس السلبي.
            </p>
          </BaseCard>

          <BaseCard hover padding="lg">
            <div class="w-14 h-14 rounded-2xl bg-numo-secondary/20 flex items-center justify-center text-3xl mb-4">
              🌈
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-2">المزاج اليومي والتقارب</h3>
            <p class="text-sm text-gray-600 leading-relaxed">
              تسجيل مبسط لشعور الطفل اليومي؛ مع خصوصية للمراهقين (13+) واقتراحات أسئلة هادئة تدعم الحوار الدافئ في المنزل.
            </p>
          </BaseCard>
        </div>
      </div>
    </section>

    <!-- الفوتر البسيط -->
    <footer class="mt-auto py-8 text-center text-xs text-gray-500">
      منصة نمو العائلية والمدرسية · الإصدار التجريبي 1.1 · صُمم بعناية لدعم أطفالنا
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '../stores/auth';
import BaseButton from '../components/common/BaseButton.vue';
import BaseCard from '../components/common/BaseCard.vue';

const authStore = useAuthStore();

const exploreAsGuest = () => {
  authStore.setGuestSession();
  alert('أهلاً بك كزائر! يمكنك استكشاف مميزات النظام والتعريفات، لتسجيل الإنجازات والمهام يلزم تسجيل الدخول بحساب.');
};
</script>
