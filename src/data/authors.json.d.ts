// Type declaration for authors.json
declare const authorsData: {
  authors: {
    [key: string]: {
      name: string;
      fullName?: string;
      bio?: string;
      title?: string;
      location?: string;
      website?: string;
      email?: string;
      avatar?: string;
      social?: {
        [key: string]: string;
      };
      skills?: string[];
      interests?: string[];
      currentProject?: string;
    };
  };
};

export default authorsData;