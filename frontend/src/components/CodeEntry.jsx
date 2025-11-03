import CodeExplainForm from './form/CodeExplainForm';
import Header from './Header';

const CodeEntry = () => {
  return (
    <div className="min-h-screen flex flex-col items-center p-6">
      <Header />
      <CodeExplainForm />
    </div>
  );
};
export default CodeEntry;
