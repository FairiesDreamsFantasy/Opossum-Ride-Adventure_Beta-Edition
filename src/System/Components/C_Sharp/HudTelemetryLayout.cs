namespace Opossum.System.Components
{
    public readonly struct HudSafeViewport
    {
        public readonly float Width;
        public readonly float Height;
        public readonly float Margin;

        public HudSafeViewport(float width, float height, float margin = 16f)
        {
            Width = width > 1f ? width : 1f;
            Height = height > 1f ? height : 1f;
            Margin = margin >= 0f ? margin : 0f;
        }

        public float EffectiveWidth => (Width - 2f * Margin) > 1f ? (Width - 2f * Margin) : 1f;
        public float EffectiveHeight => (Height - 2f * Margin) > 1f ? (Height - 2f * Margin) : 1f;
        public float DpiScaleFactor => Width < 640f ? 0.85f : (Width > 1920f ? 1.15f : 1.0f);
    }
}
