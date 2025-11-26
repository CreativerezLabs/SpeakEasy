import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Image from 'next/image';

export default function AutomateHub() {
  return (
    <main className="min-h-screen flex flex-col bg-speakeasy-black text-white">
      <Navbar />

      <div className="pt-28 pb-16"> {/* Added padding top to account for fixed navbar */}
        <div className="container mx-auto px-4 max-w-6xl">
          <header className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent">AutomateHub</h1>
            <p className="text-xl text-gray-300">AI Solutions for Knowledge Seekers and Everyday Businesses</p>
          </header>

          <section className="mb-16" id="about">
            <h2 className="text-3xl font-bold mb-6 text-white">About</h2>
            <div className="prose prose-lg max-w-none text-gray-300">
              <p>
                AutomateHub stands at the forefront of AI innovation, pioneering system-level LLM integrations that
                transform how businesses extract intelligence from digital content. Our revolutionary approach centers
                on LLM-agnostic custom patterns that transcend the limitations of model-specific solutions, delivering
                consistent, high-quality analysis across any AI framework.
              </p>
              <p>
                While our flagship technology excels at processing longform video content—distilling hours of YouTube
                podcasts into structured, actionable insights—our core innovation provides a universal framework for
                extracting intelligence from virtually any digital source.
              </p>
              <p>
                Founded on a vision of AI without boundaries, we liberate organizations from vendor lock-in,
                empowering them to implement sophisticated analysis workflows that maintain consistency regardless
                of which AI models power their operations.
              </p>
            </div>
          </section>

          <section className="mb-16" id="our-story">
            <h2 className="text-3xl font-bold mb-6 text-white">Our Story</h2>
            <div className="prose prose-lg max-w-none text-gray-300">
              <p>
                AutomateHub was born from the vision of solo founder Reza Jafar (<a href="https://rezajafar.com" className="text-yellow-400 hover:text-yellow-300">rezajafar.com</a>), who recognized a
                critical gap in the AI landscape: businesses were being forced to commit to specific LLM providers,
                limiting their flexibility and increasing dependency on proprietary systems.
              </p>
              <p>
                Drawing from extensive experience in system-level AI integration, Reza developed the core pattern
                architecture that would become AutomateHub's foundation— a truly model-agnostic framework that
                delivers consistent results regardless of the underlying AI infrastructure.
              </p>
              <p>
                Today, AutomateHub (<a href="https://automatehub.dev" className="text-yellow-400 hover:text-yellow-300">automatehub.dev</a>) continues to push the boundaries of what's possible with
                pattern-based AI solutions, empowering organizations to implement sophisticated analysis workflows
                without sacrificing flexibility or quality.
              </p>
            </div>
          </section>

          <section className="mb-16" id="what-we-do">
            <h2 className="text-3xl font-bold mb-6 text-white">What We Do</h2>
            <div className="prose prose-lg max-w-none text-gray-300">
              <p>At AutomateHub, we transform how organizations leverage AI through:</p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>
                  <strong className="text-yellow-400">Advanced Pattern Engineering:</strong> We craft sophisticated system-level patterns that extract precise
                  insights across diverse content types and AI models
                </li>
                <li>
                  <strong className="text-yellow-400">Model-Agnostic AI Solutions:</strong> Our technology liberates businesses from vendor lock-in, ensuring
                  consistent analysis quality across any LLM infrastructure
                </li>
                <li>
                  <strong className="text-yellow-400">Content Intelligence:</strong> Our patterns reveal hidden insights, connections, and opportunities within
                  videos, documents, and web content with unparalleled precision
                </li>
                <li>
                  <strong className="text-yellow-400">Enterprise Integration:</strong> Our robust APIs and tools seamlessly integrate our pattern-based analysis
                  into existing business systems and workflows
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-16" id="our-technology">
            <h2 className="text-3xl font-bold mb-6 text-white">Our Technology</h2>
            <div className="prose prose-lg max-w-none text-gray-300">
              <p>The power of AutomateHub lies in our revolutionary pattern architecture:</p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>
                  <strong className="text-yellow-400">LLM-Agnostic Framework:</strong> Our patterns deliver consistent results whether you're using OpenAI,
                  Anthropic, Google, or any other AI model
                </li>
                <li>
                  <strong className="text-yellow-400">Expansive Pattern Library:</strong> We maintain a growing ecosystem of specialized patterns tailored to
                  different analysis needs, from summarization to complex insight extraction
                </li>
                <li>
                  <strong className="text-yellow-400">Pattern Composition System:</strong> Our technology enables infinitely customizable analysis workflows
                  through intelligent pattern combination
                </li>
                <li>
                  <strong className="text-yellow-400">Adaptive Processing:</strong> Our system dynamically optimizes pattern execution based on content
                  characteristics and analysis requirements
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-16" id="client-success-stories">
            <h2 className="text-3xl font-bold mb-6 text-white">Client Success Stories</h2>
            <div className="prose prose-lg max-w-none text-gray-300">
              <p>
                While we're still early in our journey, here's how we envision AutomateHub transforming businesses
                across industries:
              </p>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-zinc-800/50 p-6 rounded-lg border border-zinc-700 hover:border-yellow-500/50 transition-colors">
                  <h3 className="text-2xl font-semibold mb-2 text-white">Financial Research Firm</h3>
                  <p className="font-medium text-yellow-400 mb-2">Challenge:</p>
                  <p className="mb-4">
                    Analyzing thousands of hours of earnings calls and financial podcasts to identify market
                    trends and investment opportunities.
                  </p>
                  <p className="font-medium text-yellow-400 mb-2">AutomateHub Solution:</p>
                  <p>
                    Our system processes this vast content library, extracting structured insights
                    about market sentiment, company performance metrics, and emerging opportunities—reducing
                    analysis time by 85% and uncovering connections human analysts might miss.
                  </p>
                </div>

                <div className="bg-zinc-800/50 p-6 rounded-lg border border-zinc-700 hover:border-yellow-500/50 transition-colors">
                  <h3 className="text-2xl font-semibold mb-2 text-white">Enterprise Knowledge Management</h3>
                  <p className="font-medium text-yellow-400 mb-2">Challenge:</p>
                  <p className="mb-4">
                    Making internal training videos, webinars, and documentation searchable and actionable
                    across the organization.
                  </p>
                  <p className="font-medium text-yellow-400 mb-2">AutomateHub Solution:</p>
                  <p>
                    Our patterns transform this content into structured knowledge bases, enabling
                    employees to instantly access relevant insights from hours of video content and thousands of
                    documents.
                  </p>
                </div>

                <div className="bg-zinc-800/50 p-6 rounded-lg border border-zinc-700 hover:border-yellow-500/50 transition-colors">
                  <h3 className="text-2xl font-semibold mb-2 text-white">Content Creation Platform</h3>
                  <p className="font-medium text-yellow-400 mb-2">Challenge:</p>
                  <p className="mb-4">
                    Helping creators identify trending topics and optimize their content strategy.
                  </p>
                  <p className="font-medium text-yellow-400 mb-2">AutomateHub Solution:</p>
                  <p>
                    By analyzing thousands of hours of competitive content, our system reveals
                    engagement patterns, topic opportunities, and optimization strategies that dramatically increase
                    creator success rates.
                  </p>
                </div>

                <div className="bg-zinc-800/50 p-6 rounded-lg border border-zinc-700 hover:border-yellow-500/50 transition-colors">
                  <h3 className="text-2xl font-semibold mb-2 text-white">AI Research Organization</h3>
                  <p className="font-medium text-yellow-400 mb-2">Challenge:</p>
                  <p className="mb-4">
                    Ensuring consistent analysis across multiple AI models and content sources.
                  </p>
                  <p className="font-medium text-yellow-400 mb-2">AutomateHub Solution:</p>
                  <p>
                    Our model-agnostic framework enables researchers to compare results across
                    different AI implementations, accelerating research and ensuring methodological consistency.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-16" id="who-we-serve">
            <h2 className="text-3xl font-bold mb-6 text-white">Who We Serve</h2>
            <div className="prose prose-lg max-w-none text-gray-300">
              <p>Our solutions empower a diverse ecosystem of forward-thinking clients:</p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>
                  <strong className="text-yellow-400">AI-Forward Businesses</strong> seeking sophisticated analysis without dependency on specific AI
                  vendors
                </li>
                <li>
                  <strong className="text-yellow-400">Research Organizations</strong> requiring methodological consistency across different content sources
                  and AI models
                </li>
                <li>
                  <strong className="text-yellow-400">Content Platforms</strong> looking to enhance their offerings with advanced content understanding
                </li>
                <li>
                  <strong className="text-yellow-400">Enterprise Knowledge Management Teams</strong> extracting structured insights from unstructured
                  content at scale
                </li>
                <li>
                  <strong className="text-yellow-400">Software Developers</strong> integrating AI capabilities into their applications through our APIs
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-16" id="conclusion">
            <div className="prose prose-lg max-w-none text-gray-300 bg-zinc-800/50 p-8 rounded-lg border border-zinc-700">
              <p>
                At AutomateHub, we're not just building another AI platform—we're pioneering a fundamental shift in
                how organizations leverage artificial intelligence. By providing truly model-agnostic pattern systems,
                we're creating a future where the power of AI analysis is limited only by imagination, not by
                technological constraints.
              </p>
              <p className="font-semibold mt-4">
                Join us in building the future of model-agnostic AI solutions at <a href="https://automatehub.dev" className="text-yellow-400 hover:text-yellow-300">automatehub.dev</a>.
              </p>
            </div>
          </section>

          <section className="text-center mb-16">
            <div className="flex justify-center items-center">
              <div className="font-medium text-lg text-gray-400">lovable logo</div>
              <div className="ml-4 text-3xl font-bold text-white">Lovable</div>
            </div>
            <p className="mt-4 text-gray-500">06:07 on Apr 04, 2025</p>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
