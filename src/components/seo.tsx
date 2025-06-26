import { Helmet } from "react-helmet-async";

// prop type 
type IProps = {
  title: string;
}

const SEOCom = ({ title }: IProps) => {
  return (
    <Helmet>
      <meta charSet="utf-8" />
      <title>{title ? `${title} - Kodr` : 'Kodr - Give Wings to Your Career'}</title>
      <meta name="description" content="Kodr - A Leading Education Platform for Learning and Growth" />
      <meta name="keywords" content="Kodr, Education, Learning, Online Courses, E-Learning" />
      <meta name="robots" content="INDEX,FOLLOW" />
    </Helmet>
  );
};

export default SEOCom;
