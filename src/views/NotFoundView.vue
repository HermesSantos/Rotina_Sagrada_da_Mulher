<script setup lang="ts">
import AppBadge from '@/components/AppBadge.vue'
import AppButton from '@/components/AppButton.vue'
import AppDivider from '@/components/AppDivider.vue'
import AppFooter from '@/components/AppFooter.vue'
import AppHeader from '@/components/AppHeader.vue'
import AppPage from '@/components/AppPage.vue'
import AppSection from '@/components/AppSection.vue'
import AppStack from '@/components/AppStack.vue'
import AppText from '@/components/AppText.vue'
import AppTitle from '@/components/AppTitle.vue'
import ScrollReveal from '@/components/ScrollReveal.vue'
import { landingContent } from '@/data/landingContent'
import { notFoundContent } from '@/data/notFoundContent'

const content = notFoundContent
</script>

<template>
  <AppPage>
    <AppHeader :brand="landingContent.header.brand" />

    <AppSection variant="cream" align="center">
      <ScrollReveal :delay-ms="0">
        <AppStack gap="md" align="center">
          <AppBadge :value="content.badge" tone="gold" />
          <AppTitle level="h1" tone="navy" :italic="false">
            {{ content.title }}
          </AppTitle>
          <AppDivider tone="gold" />
          <AppText tone="lead" :italic="false">{{ content.message }}</AppText>
          <AppButton
            :label="content.ctaLabel"
            :href="content.homeUrl"
            variant="gold"
            action="navigate"
          />
        </AppStack>
      </ScrollReveal>
    </AppSection>

    <AppFooter :brand="landingContent.footer.brand" :note="landingContent.footer.note" />
  </AppPage>
</template>
