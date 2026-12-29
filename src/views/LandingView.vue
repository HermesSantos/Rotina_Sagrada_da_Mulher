<script setup lang="ts">
import AppBadge from '@/components/AppBadge.vue'
import AppButton from '@/components/AppButton.vue'
import AppCard from '@/components/AppCard.vue'
import AppDivider from '@/components/AppDivider.vue'
import AppFooter from '@/components/AppFooter.vue'
import AppGrid from '@/components/AppGrid.vue'
import AppHeader from '@/components/AppHeader.vue'
import AppImage from '@/components/AppImage.vue'
import AppPage from '@/components/AppPage.vue'
import AppPrice from '@/components/AppPrice.vue'
import AppRow from '@/components/AppRow.vue'
import AppSection from '@/components/AppSection.vue'
import AppSplit from '@/components/AppSplit.vue'
import AppStack from '@/components/AppStack.vue'
import AppTable from '@/components/AppTable.vue'
import AppText from '@/components/AppText.vue'
import AppTitle from '@/components/AppTitle.vue'
import ScrollReveal from '@/components/ScrollReveal.vue'
import { landingContent } from '@/data/landingContent'

const content = landingContent
</script>

<template>
  <AppPage>
    <AppHeader :brand="content.header.brand" />

    <AppSection variant="cream" align="start">
      <AppSplit>
        <AppStack gap="md" align="start">
          <ScrollReveal :delay-ms="0">
            <AppBadge :value="content.hero.badge" tone="gold" />
          </ScrollReveal>
          <ScrollReveal :delay-ms="70">
            <AppText tone="eyebrow" :italic="false">{{ content.hero.eyebrow }}</AppText>
          </ScrollReveal>
          <ScrollReveal :delay-ms="130">
            <AppStack gap="sm" align="start">
              <AppTitle level="h1" tone="gold" :italic="false">
                {{ content.hero.title }}
              </AppTitle>
              <AppTitle level="h1" tone="navy" :italic="true">
                {{ content.hero.highlight }}
              </AppTitle>
            </AppStack>
          </ScrollReveal>
          <ScrollReveal :delay-ms="170">
            <AppText tone="eyebrow" :italic="false">{{ content.hero.product }}</AppText>
          </ScrollReveal>
          <ScrollReveal :delay-ms="190">
            <AppDivider tone="gold" />
          </ScrollReveal>
          <ScrollReveal :delay-ms="240">
            <AppText tone="lead" :italic="false">{{ content.hero.subtitle }}</AppText>
          </ScrollReveal>
          <ScrollReveal :delay-ms="300">
            <AppStack gap="md" align="start">
              <AppPrice :price="content.hero.price" tone="dark" />
              <AppButton
                :label="content.hero.ctaLabel"
                :href="content.hero.buyUrl"
                variant="gold"
                action="navigate"
              />
            </AppStack>
          </ScrollReveal>
        </AppStack>

        <ScrollReveal :delay-ms="180">
          <AppImage
            :src="content.hero.image.src"
            :alt="content.hero.image.alt"
            fit="poster"
          />
        </ScrollReveal>
      </AppSplit>
    </AppSection>

    <AppSection variant="white" align="center">
      <ScrollReveal :delay-ms="0">
        <AppStack gap="md" align="center">
          <AppBadge :value="content.pain.badge" tone="gold" />
          <AppTitle level="h2" tone="navy" :italic="false">
            {{ content.pain.title }}
          </AppTitle>
          <AppDivider tone="gold" />
        </AppStack>
      </ScrollReveal>
      <ScrollReveal :delay-ms="100">
        <AppStack gap="md" align="center">
          <AppText
            v-for="(paragraph, index) in content.pain.paragraphs"
            :key="index"
            tone="body"
            :italic="false"
          >
            {{ paragraph }}
          </AppText>
          <AppText tone="quote" :italic="true">{{ content.pain.quote }}</AppText>
        </AppStack>
      </ScrollReveal>
    </AppSection>

    <AppSection variant="cream" align="center">
      <ScrollReveal :delay-ms="0">
        <AppStack gap="md" align="center">
          <AppBadge :value="content.origin.badge" tone="gold" />
          <AppText tone="eyebrow" :italic="false">{{ content.origin.eyebrow }}</AppText>
          <AppTitle level="h2" tone="gold" :italic="false">
            {{ content.origin.title }}
          </AppTitle>
          <AppDivider tone="gold" />
        </AppStack>
      </ScrollReveal>
      <ScrollReveal :delay-ms="90">
        <AppStack gap="md" align="center">
          <AppText
            v-for="(paragraph, index) in content.origin.paragraphs"
            :key="index"
            tone="body"
            :italic="false"
          >
            {{ paragraph }}
          </AppText>
        </AppStack>
      </ScrollReveal>
      <ScrollReveal :delay-ms="160">
        <AppTable :headers="content.origin.table.headers" :rows="content.origin.table.rows" />
      </ScrollReveal>
      <ScrollReveal :delay-ms="220">
        <AppText tone="quote" :italic="true">{{ content.origin.quote }}</AppText>
      </ScrollReveal>
    </AppSection>

    <AppSection variant="white" align="center">
      <AppSplit>
        <AppStack gap="md" align="start">
          <ScrollReveal :delay-ms="0">
            <AppBadge :value="content.transformation.badge" tone="gold" />
          </ScrollReveal>
          <ScrollReveal :delay-ms="70">
            <AppTitle level="h2" tone="navy" :italic="false">
              {{ content.transformation.title }}
            </AppTitle>
          </ScrollReveal>
          <ScrollReveal :delay-ms="110">
            <AppTitle level="h2" tone="gold" :italic="true">
              {{ content.transformation.highlight }}
            </AppTitle>
          </ScrollReveal>
          <ScrollReveal :delay-ms="150">
            <AppDivider tone="gold" />
          </ScrollReveal>
          <ScrollReveal :delay-ms="190">
            <AppStack gap="md" align="start">
              <AppText
                v-for="(paragraph, index) in content.transformation.paragraphs"
                :key="index"
                tone="body"
                :italic="false"
              >
                {{ paragraph }}
              </AppText>
            </AppStack>
          </ScrollReveal>
        </AppStack>
        <ScrollReveal :delay-ms="140">
          <AppImage
            :src="content.transformation.image.src"
            :alt="content.transformation.image.alt"
            fit="poster"
          />
        </ScrollReveal>
      </AppSplit>

      <ScrollReveal :delay-ms="80">
        <AppTitle level="h3" tone="navy" :italic="false">
          {{ content.transformation.cardsTitle }}
        </AppTitle>
      </ScrollReveal>
      <AppGrid columns="3">
        <ScrollReveal
          v-for="(item, index) in content.transformation.cards"
          :key="item.id"
          :delay-ms="index * 80"
        >
          <AppCard variant="elevated">
            <AppTitle level="h3" tone="gold" :italic="true">{{ item.title }}</AppTitle>
            <AppText tone="body" :italic="false">{{ item.description }}</AppText>
          </AppCard>
        </ScrollReveal>
      </AppGrid>
    </AppSection>

    <AppSection variant="navy" align="center">
      <ScrollReveal :delay-ms="0">
        <AppCard variant="glass">
          <AppStack gap="md" align="center">
            <AppBadge :value="content.offer.badge" tone="light" />
            <AppTitle level="h2" tone="light" :italic="true">
              {{ content.offer.title }}
            </AppTitle>
            <AppTitle level="h2" tone="gold" :italic="true">
              {{ content.offer.highlight }}
            </AppTitle>
            <AppDivider tone="light" />
            <AppText
              v-for="(paragraph, index) in content.offer.paragraphs"
              :key="index"
              tone="light"
              :italic="false"
            >
              {{ paragraph }}
            </AppText>
            <AppPrice :price="content.offer.price" tone="light" />
            <AppRow align="center">
              <AppButton
                :label="content.offer.ctaLabel"
                :href="content.offer.buyUrl"
                variant="gold"
                action="navigate"
              />
            </AppRow>
          </AppStack>
        </AppCard>
      </ScrollReveal>
    </AppSection>

    <AppFooter :brand="content.footer.brand" :note="content.footer.note" />
  </AppPage>
</template>
