export default function Footer() {
  return (
    <footer className="footer footer-center py-2 bg-base-300 text-base-content">
      <div>
        <p className="font-bold">
          SurakshitDataVault © {new Date().getFullYear()} - All rights reserved.
        </p>
        <p className="text-sm opacity-70">
          Built with ❤️ by the SurakshitDataVault Team.
        </p>
      </div>
    </footer>
  );
}
