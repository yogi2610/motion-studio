import React from 'react';
import { Img, staticFile } from 'remotion';
import { THEME } from '../theme';

/**
 * Katalog terpusat seluruh aset visual reusable.
 * - Seluruh aset gambar, stiker, ikon UI, prop, & tekstur berada RATA (flat) di `public/images/` tanpa subfolder.
 * - Aset khusus promo SaaS MenikahBersama berada di `public/library/brand/`.
 */
export const LIBRARY_ASSETS = {
    // === 1. STIKER REAKSI & EMOSI UNIVERSAL (public/images/) ===
    lightbulb: 'images/lightbulb.png',
    warning: 'images/warning.png',
    check: 'images/check.png',
    cross: 'images/cross.png',
    question: 'images/question.png',
    exclamation: 'images/exclamation.png',
    fire: 'images/fire.png',
    heart: 'images/heart.png',
    sparkle: 'images/sparkle.png',

    // === 2. IKON UI & CTA CHANNEL (public/images/) ===
    bookmark: 'images/bookmark.png',
    share: 'images/share.png',
    comment: 'images/comment.png',
    search: 'images/search.png',
    clock: 'images/clock.png',
    megaphone: 'images/megaphone.png',

    // === 3. PROPS ALAM & SAINS (public/images/) ===
    tree: 'images/tree.png',
    roots: 'images/roots.png',
    leaf: 'images/leaf.png',
    sprout: 'images/sprout.png',
    flower: 'images/flower.png',
    fruit: 'images/fruit.png',

    // === 4. PROPS HUBUNGAN, RUMAH TANGGA, FINANSIAL & PERNIKAHAN (public/images/) ===
    ring: 'images/ring.png',
    checklist: 'images/checklist.png',
    house_smoke: 'images/house_smoke.png',
    house_cozy: 'images/house_cozy.png',
    key: 'images/key.png',
    wallet: 'images/wallet.png',
    piggybank: 'images/piggybank.png',
    creditcard: 'images/creditcard.png',
    bill: 'images/bill.png',
    fence: 'images/fence.png',
    stroller: 'images/stroller.png',
    pacifier: 'images/pacifier.png',
    baby_shoes: 'images/baby_shoes.png',
    attire: 'images/attire.png',
    batik: 'images/batik.png',
    buffet: 'images/buffet.png',
    camera: 'images/camera.png',
    car: 'images/car.png',
    cloche: 'images/cloche.png',
    envelope: 'images/envelope.png',
    makeup: 'images/makeup.png',
    pelaminan: 'images/pelaminan.png',
    venue: 'images/venue.png',

    // === 5. PROPS OBROLAN PRA-NIKAH, KEUANGAN & PRIORITAS NAFKAH (public/images/) ===
    parents: 'images/parents.png',
    family_group: 'images/family_group.png',
    coffee_cup: 'images/coffee_cup.png',
    weekend_calendar: 'images/weekend_calendar.png',
    catering_cloche: 'images/catering_cloche.png',
    catering_buffet: 'images/catering_buffet.png',
    bank_book: 'images/bank_book.png',
    mbanking_phone: 'images/mbanking_phone.png',
    balance_scale: 'images/balance_scale.png',
    priority_ribbon: 'images/priority_ribbon.png',
    coin_jar: 'images/coin_jar.png',
    money_envelope: 'images/money_envelope.png',
    mother: 'images/mother.png',
    agreement_hands: 'images/agreement_hands.png',
    family_discussion: 'images/family_discussion.png',

    // === 6. TEKSTUR (public/images/) ===
    paper_grain: 'images/paper_grain.png',

    // === 7. BRAND PROMO (MenikahBersama — menikahbersama.my.id) ===
    logo_menikahbersama: 'library/brand/logo_menikahbersama.png',
    app_dashboard: 'library/brand/app_dashboard.jpg',
    app_budget: 'library/brand/app_budget.jpg',
    app_checklist: 'library/brand/app_checklist.jpg',
    app_kua: 'library/brand/app_kua.jpg',
    app_rundown: 'library/brand/app_rundown.jpg',
    app_seragam: 'library/brand/app_seragam.jpg',
    app_seserahan: 'library/brand/app_seserahan.jpg',
    app_tamu: 'library/brand/app_tamu.jpg',
    studio_tema: 'library/brand/studio_tema.jpg',
    studio_efek: 'library/brand/studio_efek.jpg',
    studio_mempelai: 'library/brand/studio_mempelai.jpg',
} as const;

export const BRAND_VIDEOS = {
    live_preview: 'library/brand/live_preview.mp4',
} as const;

export type LibraryAssetName = keyof typeof LIBRARY_ASSETS;

export interface LibraryAssetProps {
    name: LibraryAssetName;
    size?: number;
    width?: number;
    height?: number;
    celShadow?: boolean;
    style?: React.CSSProperties;
}

/**
 * Komponen pemanggil aset library yang aman secara tipe (TypeScript autocomplete).
 */
export const LibraryAsset: React.FC<LibraryAssetProps> = ({
    name,
    size = 240,
    width,
    height,
    celShadow = true,
    style,
}) => {
    return (
        <Img
            src={staticFile(LIBRARY_ASSETS[name])}
            style={{
                width: width ?? size,
                height: height ?? size,
                objectFit: 'contain',
                filter: celShadow
                    ? `drop-shadow(0 12px 0 ${THEME.colors.celShadow})`
                    : undefined,
                ...style,
            }}
        />
    );
};
