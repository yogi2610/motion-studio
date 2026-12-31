import React from 'react';
import { Img, staticFile } from 'remotion';
import { THEME } from '../theme';

/**
 * Katalog terpusat aset visual reusable (public/library/).
 * Dipakai di seluruh proyek agar ciri khas channel konsisten dan produksi lebih cepat.
 */
export const LIBRARY_ASSETS = {
    // === 1. STIKER REAKSI & EMOSI UNIVERSAL ===
    lightbulb: 'library/stickers/lightbulb.png',
    warning: 'library/stickers/warning.png',
    check: 'library/stickers/check.png',
    cross: 'library/stickers/cross.png',
    question: 'library/stickers/question.png',
    exclamation: 'library/stickers/exclamation.png',
    fire: 'library/stickers/fire.png',
    heart: 'library/stickers/heart.png',
    sparkle: 'library/stickers/sparkle.png',

    // === 2. IKON UI & CTA CHANNEL ===
    bookmark: 'library/ui/bookmark.png',
    share: 'library/ui/share.png',
    comment: 'library/ui/comment.png',
    search: 'library/ui/search.png',
    clock: 'library/ui/clock.png',
    megaphone: 'library/ui/megaphone.png',

    // === 3. PROPS UMUM (ALAM, RUMAH TANGGA, FINANSIAL, HUBUNGAN) ===
    tree: 'library/props/tree.png',
    roots: 'library/props/roots.png',
    leaf: 'library/props/leaf.png',
    sprout: 'library/props/sprout.png',
    flower: 'library/props/flower.png',
    fruit: 'library/props/fruit.png',
    ring: 'library/props/ring.png',
    checklist: 'library/props/checklist.png',
    house_smoke: 'library/props/house_smoke.png',
    house_cozy: 'library/props/house_cozy.png',
    key: 'library/props/key.png',
    wallet: 'library/props/wallet.png',
    piggybank: 'library/props/piggybank.png',
    creditcard: 'library/props/creditcard.png',
    bill: 'library/props/bill.png',
    fence: 'library/props/fence.png',
    stroller: 'library/props/stroller.png',
    pacifier: 'library/props/pacifier.png',
    baby_shoes: 'library/props/baby_shoes.png',

    // === 4. TEKSTUR ===
    paper_grain: 'library/textures/paper_grain.png',

    // === 5. BRAND PROMO (MenikahBersama — menikahbersama.my.id) ===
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
