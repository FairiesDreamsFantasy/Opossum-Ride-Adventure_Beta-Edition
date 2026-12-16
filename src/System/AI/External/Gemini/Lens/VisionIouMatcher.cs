namespace Gemini.Lens
{
    public readonly struct LensBoundingBox
    {
        public readonly float XMin;
        public readonly float YMin;
        public readonly float XMax;
        public readonly float YMax;

        public LensBoundingBox(float xMin, float yMin, float xMax, float yMax)
        {
            XMin = xMin;
            YMin = yMin;
            XMax = xMax > xMin ? xMax : xMin;
            YMax = yMax > yMin ? yMax : yMin;
        }

        public float Area => (XMax - XMin) * (YMax - YMin);

        public static float ComputeIoU(in LensBoundingBox a, in LensBoundingBox b)
        {
            float ixMin = a.XMin > b.XMin ? a.XMin : b.XMin;
            float iyMin = a.YMin > b.YMin ? a.YMin : b.YMin;
            float ixMax = a.XMax < b.XMax ? a.XMax : b.XMax;
            float iyMax = a.YMax < b.YMax ? a.YMax : b.YMax;

            float iw = ixMax - ixMin;
            float ih = iyMax - iyMin;
            if (iw <= 0f || ih <= 0f) return 0f;

            float intersection = iw * ih;
            float unionArea = a.Area + b.Area - intersection;
            return unionArea > 1e-7f ? intersection / unionArea : 0f;
        }
    }
}
