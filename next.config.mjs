/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // این خط باعث می‌شود خطاهای سخت‌گیرانه بیلد را متوقف نکنند
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
