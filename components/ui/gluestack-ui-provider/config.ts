'use client';
import { vars } from 'nativewind';

/**
 * Gluestack color scales mapped to the Finhite palette.
 * Values are space-separated RGB triplets (nativewind rgb(var(...)) format).
 *
 * Scale semantics per family:
 *   0..400 = lighter tints (up to near-white)
 *   500    = base color
 *   600..950 = darker shades (down to near-black)
 *
 * Changing the palette here re-themes every gluestack component
 * (Button, Input, Text, Badge, etc.) app-wide.
 */

export const config = {
  light: vars({
    /* Primary — deep indigo (#40309B) */
    '--color-primary-0':   '247 245 254',
    '--color-primary-50':  '237 233 251',
    '--color-primary-100': '220 213 245',
    '--color-primary-200': '185 170 234',
    '--color-primary-300': '150 127 223',
    '--color-primary-400': '115 89 210',
    '--color-primary-500': '64 48 155',
    '--color-primary-600': '54 40 129',
    '--color-primary-700': '46 33 114',
    '--color-primary-800': '37 27 91',
    '--color-primary-900': '29 21 72',
    '--color-primary-950': '19 14 49',

    /* Secondary — ink / charcoal-navy (#231F3D, ink2 #4A4663) */
    '--color-secondary-0':   '250 250 252',
    '--color-secondary-50':  '240 239 245',
    '--color-secondary-100': '219 217 228',
    '--color-secondary-200': '183 179 202',
    '--color-secondary-300': '147 141 176',
    '--color-secondary-400': '111 103 150',
    '--color-secondary-500': '74 70 99',
    '--color-secondary-600': '55 51 78',
    '--color-secondary-700': '43 39 66',
    '--color-secondary-800': '35 31 61',
    '--color-secondary-900': '25 22 43',
    '--color-secondary-950': '14 12 24',

    /* Tertiary — warm coral (#EF7A57) */
    '--color-tertiary-0':   '255 250 248',
    '--color-tertiary-50':  '252 234 226',
    '--color-tertiary-100': '250 214 199',
    '--color-tertiary-200': '246 178 155',
    '--color-tertiary-300': '242 143 110',
    '--color-tertiary-400': '241 132 96',
    '--color-tertiary-500': '239 122 87',
    '--color-tertiary-600': '216 100 68',
    '--color-tertiary-700': '176 79 53',
    '--color-tertiary-800': '132 58 39',
    '--color-tertiary-900': '90 39 26',
    '--color-tertiary-950': '55 23 15',

    /* Error — danger (#D64550) */
    '--color-error-0':   '254 246 246',
    '--color-error-50':  '251 231 232',
    '--color-error-100': '246 205 208',
    '--color-error-200': '239 155 162',
    '--color-error-300': '231 105 115',
    '--color-error-400': '223 85 95',
    '--color-error-500': '214 69 80',
    '--color-error-600': '182 55 66',
    '--color-error-700': '149 42 52',
    '--color-error-800': '111 30 38',
    '--color-error-900': '82 21 27',
    '--color-error-950': '47 11 15',

    /* Success — growth green (#1E9C6A) */
    '--color-success-0':   '244 251 248',
    '--color-success-50':  '223 243 232',
    '--color-success-100': '187 231 210',
    '--color-success-200': '130 210 178',
    '--color-success-300': '78 189 148',
    '--color-success-400': '45 175 127',
    '--color-success-500': '30 156 106',
    '--color-success-600': '25 133 90',
    '--color-success-700': '21 110 74',
    '--color-success-800': '16 84 57',
    '--color-success-900': '12 62 42',
    '--color-success-950': '6 33 22',

    /* Warning — soft gold (#C89A3D) */
    '--color-warning-0':   '253 249 240',
    '--color-warning-50':  '247 236 211',
    '--color-warning-100': '240 220 174',
    '--color-warning-200': '226 194 122',
    '--color-warning-300': '213 171 78',
    '--color-warning-400': '205 161 68',
    '--color-warning-500': '200 154 61',
    '--color-warning-600': '172 132 52',
    '--color-warning-700': '143 110 43',
    '--color-warning-800': '108 82 32',
    '--color-warning-900': '79 60 24',
    '--color-warning-950': '47 36 14',

    /* Info — reuse indigo */
    '--color-info-0':   '247 245 254',
    '--color-info-50':  '237 233 251',
    '--color-info-100': '220 213 245',
    '--color-info-200': '185 170 234',
    '--color-info-300': '150 127 223',
    '--color-info-400': '115 89 210',
    '--color-info-500': '64 48 155',
    '--color-info-600': '54 40 129',
    '--color-info-700': '46 33 114',
    '--color-info-800': '37 27 91',
    '--color-info-900': '29 21 72',
    '--color-info-950': '19 14 49',

    /* Typography — ink scale */
    '--color-typography-0':   '255 255 255',
    '--color-typography-50':  '247 246 250',
    '--color-typography-100': '234 232 240',
    '--color-typography-200': '208 204 222',
    '--color-typography-300': '174 168 197',
    '--color-typography-400': '140 133 173',
    '--color-typography-500': '122 117 145',
    '--color-typography-600': '90 85 118',
    '--color-typography-700': '74 70 99',
    '--color-typography-800': '55 51 76',
    '--color-typography-900': '35 31 61',
    '--color-typography-950': '19 17 33',

    /* Outline — warm sand line (#EBE3D4) */
    '--color-outline-0':   '254 253 250',
    '--color-outline-50':  '247 244 236',
    '--color-outline-100': '240 232 214',
    '--color-outline-200': '235 227 212',
    '--color-outline-300': '217 205 183',
    '--color-outline-400': '189 174 149',
    '--color-outline-500': '160 145 115',
    '--color-outline-600': '128 115 90',
    '--color-outline-700': '96 85 66',
    '--color-outline-800': '65 57 43',
    '--color-outline-900': '40 35 26',
    '--color-outline-950': '20 17 13',

    /* Background — warm off-white base */
    '--color-background-0':   '255 255 255',
    '--color-background-50':  '250 246 239',
    '--color-background-100': '244 239 229',
    '--color-background-200': '235 227 212',
    '--color-background-300': '217 205 183',
    '--color-background-400': '189 174 149',
    '--color-background-500': '155 138 108',
    '--color-background-600': '122 117 145',
    '--color-background-700': '74 70 99',
    '--color-background-800': '55 51 76',
    '--color-background-900': '35 31 61',
    '--color-background-950': '19 17 33',

    /* Background Special */
    '--color-background-error':   '251 231 232',
    '--color-background-warning': '247 236 211',
    '--color-background-success': '223 243 232',
    '--color-background-muted':   '244 239 229',
    '--color-background-info':    '237 233 251',

    /* Focus Ring Indicator */
    '--color-indicator-primary': '64 48 155',
    '--color-indicator-info':    '64 48 155',
    '--color-indicator-error':   '214 69 80',
  }),
  dark: vars({
    /* Primary — dark indigo (#9C8BF5) */
    '--color-primary-0':   '19 14 49',
    '--color-primary-50':  '29 21 72',
    '--color-primary-100': '43 36 82',
    '--color-primary-200': '65 51 129',
    '--color-primary-300': '91 74 175',
    '--color-primary-400': '122 103 210',
    '--color-primary-500': '156 139 245',
    '--color-primary-600': '180 166 255',
    '--color-primary-700': '197 184 255',
    '--color-primary-800': '217 208 255',
    '--color-primary-900': '236 231 255',
    '--color-primary-950': '250 248 255',

    /* Secondary — dark ink */
    '--color-secondary-0':   '14 12 24',
    '--color-secondary-50':  '25 22 43',
    '--color-secondary-100': '35 31 61',
    '--color-secondary-200': '55 51 78',
    '--color-secondary-300': '74 70 99',
    '--color-secondary-400': '111 103 150',
    '--color-secondary-500': '155 149 184',
    '--color-secondary-600': '183 179 202',
    '--color-secondary-700': '211 208 224',
    '--color-secondary-800': '229 227 238',
    '--color-secondary-900': '243 240 251',
    '--color-secondary-950': '250 250 252',

    /* Tertiary — dark coral (#F6906C) */
    '--color-tertiary-0':   '55 23 15',
    '--color-tertiary-50':  '90 39 26',
    '--color-tertiary-100': '132 58 39',
    '--color-tertiary-200': '176 79 53',
    '--color-tertiary-300': '216 100 68',
    '--color-tertiary-400': '239 122 87',
    '--color-tertiary-500': '246 144 108',
    '--color-tertiary-600': '250 175 143',
    '--color-tertiary-700': '253 203 175',
    '--color-tertiary-800': '255 224 205',
    '--color-tertiary-900': '255 239 226',
    '--color-tertiary-950': '255 248 240',

    /* Error — dark danger (#F0707A) */
    '--color-error-0':   '47 11 15',
    '--color-error-50':  '82 21 27',
    '--color-error-100': '111 30 38',
    '--color-error-200': '149 42 52',
    '--color-error-300': '182 55 66',
    '--color-error-400': '214 69 80',
    '--color-error-500': '240 112 122',
    '--color-error-600': '246 148 154',
    '--color-error-700': '250 181 185',
    '--color-error-800': '253 208 210',
    '--color-error-900': '254 230 231',
    '--color-error-950': '254 244 244',

    /* Success — dark green (#4BC68E) */
    '--color-success-0':   '6 33 22',
    '--color-success-50':  '12 62 42',
    '--color-success-100': '16 84 57',
    '--color-success-200': '21 110 74',
    '--color-success-300': '25 133 90',
    '--color-success-400': '30 156 106',
    '--color-success-500': '75 198 142',
    '--color-success-600': '129 217 176',
    '--color-success-700': '167 229 199',
    '--color-success-800': '198 238 217',
    '--color-success-900': '224 246 234',
    '--color-success-950': '242 252 247',

    /* Warning — dark gold (#E4BC69) */
    '--color-warning-0':   '47 36 14',
    '--color-warning-50':  '79 60 24',
    '--color-warning-100': '108 82 32',
    '--color-warning-200': '143 110 43',
    '--color-warning-300': '172 132 52',
    '--color-warning-400': '200 154 61',
    '--color-warning-500': '228 188 105',
    '--color-warning-600': '236 208 148',
    '--color-warning-700': '242 222 179',
    '--color-warning-800': '247 234 205',
    '--color-warning-900': '251 244 227',
    '--color-warning-950': '253 250 244',

    /* Info — mirror primary */
    '--color-info-0':   '19 14 49',
    '--color-info-50':  '29 21 72',
    '--color-info-100': '43 36 82',
    '--color-info-200': '65 51 129',
    '--color-info-300': '91 74 175',
    '--color-info-400': '122 103 210',
    '--color-info-500': '156 139 245',
    '--color-info-600': '180 166 255',
    '--color-info-700': '197 184 255',
    '--color-info-800': '217 208 255',
    '--color-info-900': '236 231 255',
    '--color-info-950': '250 248 255',

    /* Typography — inverted for dark bg */
    '--color-typography-0':   '19 17 33',
    '--color-typography-50':  '35 31 61',
    '--color-typography-100': '55 51 76',
    '--color-typography-200': '74 70 99',
    '--color-typography-300': '90 85 118',
    '--color-typography-400': '122 117 145',
    '--color-typography-500': '155 149 184',
    '--color-typography-600': '174 168 197',
    '--color-typography-700': '201 196 224',
    '--color-typography-800': '221 217 238',
    '--color-typography-900': '243 240 251',
    '--color-typography-950': '254 254 255',

    /* Outline — dark line (#332D55) */
    '--color-outline-0':   '20 17 13',
    '--color-outline-50':  '40 35 26',
    '--color-outline-100': '51 45 85',
    '--color-outline-200': '75 65 110',
    '--color-outline-300': '96 85 130',
    '--color-outline-400': '128 115 155',
    '--color-outline-500': '160 145 175',
    '--color-outline-600': '189 174 195',
    '--color-outline-700': '217 205 220',
    '--color-outline-800': '235 227 235',
    '--color-outline-900': '247 244 246',
    '--color-outline-950': '254 253 253',

    /* Background — deep indigo-navy */
    '--color-background-0':   '31 27 54',
    '--color-background-50':  '21 18 38',
    '--color-background-100': '40 35 68',
    '--color-background-200': '51 45 85',
    '--color-background-300': '75 65 110',
    '--color-background-400': '122 117 145',
    '--color-background-500': '155 149 184',
    '--color-background-600': '183 179 202',
    '--color-background-700': '211 208 224',
    '--color-background-800': '229 227 238',
    '--color-background-900': '243 240 251',
    '--color-background-950': '254 254 255',

    /* Background Special */
    '--color-background-error':   '60 35 56',
    '--color-background-warning': '55 48 74',
    '--color-background-success': '30 58 56',
    '--color-background-muted':   '40 35 68',
    '--color-background-info':    '43 36 82',

    /* Focus Ring Indicator */
    '--color-indicator-primary': '156 139 245',
    '--color-indicator-info':    '156 139 245',
    '--color-indicator-error':   '240 112 122',
  }),
};
