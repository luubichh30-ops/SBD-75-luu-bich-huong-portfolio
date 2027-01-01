/**
 * Hằng số cấu hình tập trung cho toàn bộ chuyển động & tương tác 3D.
 * Mọi hiệu ứng đơn lẻ không vượt quá 0.8s; chuỗi vào trang Hero dưới 2s.
 */
export const MOTION_CONFIG = Object.freeze({
  TRANSITION: Object.freeze({
    EXIT_SEC: 0.4,
    ENTER_SEC: 0.5,
    OVERLAY_IN_SEC: 0.34,
    OVERLAY_OUT_SEC: 0.38,
    STAGGER_SEC: 0.07
  }),

  DURATION: Object.freeze({
    FAST: 0.3,
    MEDIUM: 0.6,
    SLOW: 0.8,
    INTRO_BUDGET: 1.7
  }),

  EASE: Object.freeze({
    IN: "power3.out",
    IN_OUT: "power2.inOut"
  }),

  PARTICLES: Object.freeze({
    DESKTOP: 900,
    MOBILE: 320,
    MAX_PIXEL_RATIO: 1.5,
    REACT_RADIUS_WORLD: 2.35,
    PUSH_STRENGTH: 0.72,
    LERP: 0.085,
    MAX_SPEED: 0.22
  }),

  HERO_CHAR: Object.freeze({
    REACT_RADIUS_PX: 240,
    MAX_ROTATE_DEG: 6,
    MAX_SHIFT_PX: 6
  }),

  TILT: Object.freeze({
    MAX_DEG: 10,
    LIFT_Z_PX: 14,
    RESET_SEC: 0.5
  }),

  MAGNETIC: Object.freeze({
    RADIUS_PX: 80,
    MAX_SHIFT_PX: 8,
    INNER_FACTOR: -0.35
  }),

  CURSOR: Object.freeze({
    DOT_LERP: 0.46,
    RING_LERP: 0.16
  }),

  GOAL_FLIP_STAGGER_SEC: 0.12,

  LOW_END: Object.freeze({
    MIN_CORES: 2,
    MIN_MEMORY_GB: 2,
    MOBILE_BREAKPOINT_PX: 768
  })
});
