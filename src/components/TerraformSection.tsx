"use client";

const TerraformSection = () => {
  return (
    <section className="bg-black py-24">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-white mb-6">
            Enterprise APIs require an enterprise-level experience
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          <div className="p-6 rounded-lg">
            <h3 className="text-white text-xl font-semibold mb-3">Speed Up API Integration</h3>
            <p className="text-gray-400">
              SDKs improve API integration times up to 60% by eliminating the need for users to write boring boilerplate code.
            </p>
          </div>
          <div className="p-6 rounded-lg">
            <h3 className="text-white text-xl font-semibold mb-3">Reduce API Support</h3>
            <p className="text-gray-400">
              Users who integrate with SDKs stay integrated. SDKs eliminate most common implementation mistakes
            </p>
          </div>
          <div className="p-6 rounded-lg">
            <h3 className="text-white text-xl font-semibold mb-3">Reach New Users</h3>
            <p className="text-gray-400">
              SDKs make your API available to more potential users by embedding you in every programming language community.
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-white mb-6 text-center">
            Terraform Providers Made Easy
          </h2>
          <p className="text-gray-400 text-lg text-center max-w-2xl mx-auto mb-16">
            Unlocking access to your product through Terraform has never been easier.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-speakeasy-darkgray rounded-lg p-6">
              <h3 className="text-white text-xl font-semibold mb-3">Resources</h3>
              <p className="text-gray-400">
                Define the entities and operations available for configuration
              </p>
            </div>
            <div className="bg-speakeasy-darkgray rounded-lg p-6">
              <h3 className="text-white text-xl font-semibold mb-3">Plan validators</h3>
              <p className="text-gray-400">
                Automatic validation from OpenAPI: format, minimum, maximum, pattern, uniqueItems, and more
              </p>
            </div>
            <div className="bg-speakeasy-darkgray rounded-lg p-6">
              <h3 className="text-white text-xl font-semibold mb-3">Plan modifiers</h3>
              <p className="text-gray-400">
                Automatic modifiers from OpenAPI: default, const
              </p>
            </div>
            <div className="bg-speakeasy-darkgray rounded-lg p-6">
              <h3 className="text-white text-xl font-semibold mb-3">Enterprise-friendly</h3>
              <p className="text-gray-400">
                Handle complex API landscapes with ease including multiple API calls
              </p>
            </div>
            <div className="bg-speakeasy-darkgray rounded-lg p-6">
              <h3 className="text-white text-xl font-semibold mb-3">Extensibility</h3>
              <p className="text-gray-400">
                Integrate custom resources, plan validators and modifiers into generation
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TerraformSection;
