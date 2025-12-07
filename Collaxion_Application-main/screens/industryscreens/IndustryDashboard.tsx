import { Ionicons } from "@expo/vector-icons";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
} from "@react-navigation/drawer";
import { useNavigation } from "@react-navigation/native";
import * as ImagePicker from 'expo-image-picker';
import React, { createContext, useContext, useRef, useState , useEffect} from "react";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View

} from "react-native";

const { width } = Dimensions.get('window');

// --- THEME COLORS ---
const COLORS = {
  primary: "#193648",       // Navy Blue
  secondary: "#2C5364",     // Slate
  accent: "#e8f0f5",        // Light Blue Background
  background: "#F8F9FA",    // App Background
  white: "#FFFFFF",
  text: "#1F2937",
  textLight: "#6B7280",
  success: "#10B981",       // Active Green
  warning: "#F59E0B",       // Draft/Expiring Yellow
  danger: "#EF4444",        // Expired Red
  border: "#E5E7EB",
  draft: "#9CA3AF",         // Draft Gray
  botBubble: "#E0F2FE",
  userBubble: "#193648"
};

// --- DATA CONTEXT ---
const DashboardContext = createContext<any>(null);

const DashboardProvider = ({ children }: any) => {
  // --- STATES ---
  const [internships, setInternships] = useState([
    {
      id: 1,
      title: "Frontend Developer Intern",
      company: "Tech Solutions",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
      skills: "React, TypeScript",
      date: "2024-01-20",
      applications: 45,
      status: "Active"
    },
  ]);

  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "AI Healthcare Diagnostics",
      type: "Research",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80",
      date: "2024-01-22",
      applications: 23,
      status: "Active"
    },
  ]);

  const [mous, setMous] = useState([
    {
      id: 1,
      mouNumber: "MOU-2023-001",
      title: "Industry-Academia Research Collaboration",
      university: "Riphah International University",
      universityLogo: "https://www.riphah.edu.pk/wp-content/uploads/2023/01/cropped-Riphah-logo.png",
      industryLogo: "https://ui-avatars.com/api/?name=Tech+Solutions&background=193648&color=fff&size=256",
      dept: "Software Engineering Department",
      type: "Research Collaboration",
      status: "Active",
      category: "active",
      startDate: "2023-11-15",
      endDate: "2025-11-15",
      duration: "2 Years",
      description: "Collaboration for AI-based research projects and student internships",
      objectives: [
        "Joint research publications",
        "Student internship programs",
        "Faculty exchange programs",
        "Shared lab resources"
      ],
      terms: [
        "Duration: 2 years renewable",
        "Intellectual property shared 60-40",
        "Minimum 10 internships per year",
        "Quarterly progress reviews"
      ],
      industrySignatory: "Ahmed Khan, CEO Tech Solutions",
      universitySignatory: "Dr. Muhammad Ali, Dean SE Department",
      industrySignature: "https://i.ibb.co/0jQY6ZL/signature1.png",
      universitySignature: "https://i.ibb.co/5WjRc3N/signature2.png",
      lastRenewed: "2023-11-15",
      nextReview: "2024-05-15",
      contactPerson: "Dr. Sarah Johnson",
      contactEmail: "sarah.j@riphah.edu.pk",
      contactPhone: "+92 51 111 222 333"
    },
    {
      id: 2,
      mouNumber: "MOU-2024-002",
      title: "Student Training & Placement Program",
      university: "NUST University",
      universityLogo: "https://upload.wikimedia.org/wikipedia/en/thumb/7/7f/National_University_of_Sciences_and_Technology_logo.png/220px-National_University_of_Sciences_and_Technology_logo.png",
      industryLogo: "https://ui-avatars.com/api/?name=Cloud+Systems&background=2C5364&color=fff&size=256",
      dept: "Computer Science Department",
      type: "Training & Placement",
      status: "Draft",
      category: "draft",
      startDate: "2024-02-01",
      endDate: "2026-02-01",
      duration: "2 Years",
      description: "Annual training program for final year students with job placement opportunities",
      objectives: [
        "Train 50 students annually",
        "Provide industry certifications",
        "Guaranteed interviews for top performers",
        "Curriculum development input"
      ],
      terms: [
        "Training costs shared 70-30",
        "Minimum 20 job placements per year",
        "Monthly feedback sessions",
        "Certification exams provided"
      ],
      industrySignatory: "Sara Ahmed, HR Director Cloud Systems",
      universitySignatory: "Prof. Asif Mahmood, Head of CS Dept",
      industrySignature: "",
      universitySignature: "",
      lastRenewed: "",
      nextReview: "2024-03-01",
      contactPerson: "Ali Raza",
      contactEmail: "ali.raza@nust.edu.pk",
      contactPhone: "+92 51 444 555 666"
    },
    {
      id: 3,
      mouNumber: "MOU-2022-003",
      title: "Technology Transfer Agreement",
      university: "LUMS University",
      universityLogo: "https://upload.wikimedia.org/wikipedia/en/thumb/1/19/LUMS_logo.png/220px-LUMS_logo.png",
      industryLogo: "https://ui-avatars.com/api/?name=Data+Tech&background=10B981&color=fff&size=256",
      dept: "Engineering Department",
      type: "Technology Transfer",
      status: "Expired",
      category: "expired",
      startDate: "2022-03-10",
      endDate: "2023-12-31",
      duration: "1 Year 9 Months",
      description: "Transfer of blockchain research technology to industry",
      objectives: [
        "Commercialize blockchain research",
        "Develop joint patents",
        "Create spin-off company",
        "Revenue sharing model"
      ],
      terms: [
        "Revenue sharing 50-50",
        "Patent filing costs shared",
        "Exclusive license for 3 years",
        "Annual royalty payments"
      ],
      industrySignatory: "Kamran Shah, CTO Data Tech",
      universitySignatory: "Dr. Fatima Noor, Director Research",
      industrySignature: "https://i.ibb.co/0jQY6ZL/signature1.png",
      universitySignature: "https://i.ibb.co/5WjRc3N/signature2.png",
      lastRenewed: "2022-03-10",
      nextReview: "",
      contactPerson: "Dr. Usman Khalid",
      contactEmail: "usman.k@lums.edu.pk",
      contactPhone: "+92 42 777 888 999"
    },
  ]);

  const [userProfile, setUserProfile] = useState({
    name: "Tech Solutions",
    companyName: "Tech Solutions",
    email: "hr@techsolutions.com",
    logo: "https://ui-avatars.com/api/?name=Tech+Solutions&background=193648&color=fff&size=256",
    industry: "Information Technology",
    phone: "+92 300 1234567",
    website: "https://techsolutions.com",
    address: "Islamabad, Pakistan",
    about: "We are a leading software house specializing in AI and Web Development."
  });

  // --- ACTIONS ---
  const addInternship = (data: any) => {
    const newInternship = { id: Date.now(), ...data, date: new Date().toISOString().split('T')[0], applications: 0, status: "Active" };
    setInternships([newInternship, ...internships]);
  };

  const addProject = (data: any) => {
    const newProject = { id: Date.now(), ...data, date: new Date().toISOString().split('T')[0], applications: 0, status: "Active" };
    setProjects([newProject, ...projects]);
  };

  const addMoU = (data: any) => {
    const today = new Date();
    const endDate = new Date();
    if (data.duration === '6 Months') endDate.setMonth(endDate.getMonth() + 6);
    else if (data.duration === '1 Year') endDate.setFullYear(endDate.getFullYear() + 1);
    else if (data.duration === '2 Years') endDate.setFullYear(endDate.getFullYear() + 2);
    else endDate.setFullYear(endDate.getFullYear() + 5);

    const newMou = {
      id: Date.now(),
      mouNumber: `MOU-${new Date().getFullYear()}-${String(mous.length + 1).padStart(3, '0')}`,
      title: data.title || "Industry-Academia Collaboration",
      university: data.university || "Riphah International University",
      universityLogo: data.universityLogo || "https://www.riphah.edu.pk/wp-content/uploads/2023/01/cropped-Riphah-logo.png",
      industryLogo: userProfile.logo,
      dept: data.dept || "Software Engineering Department",
      type: data.type || "Research Collaboration",
      status: "Draft",
      category: "draft",
      startDate: today.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
      duration: data.duration || "1 Year",
      description: data.description || "Collaboration agreement between industry and academia",
      objectives: data.objectives || ["Student internships", "Research collaboration"],
      terms: data.terms || ["Annual review required", "Renewable agreement"],
      industrySignatory: "To be signed",
      universitySignatory: "To be signed",
      industrySignature: "",
      universitySignature: "",
      lastRenewed: "",
      nextReview: new Date(today.setMonth(today.getMonth() + 3)).toISOString().split('T')[0],
      contactPerson: data.contactPerson || "University Liaison Officer",
      contactEmail: data.contactEmail || "liaison@university.edu.pk",
      contactPhone: data.contactPhone || "+92 300 0000000"
    };
    
    setMous([newMou, ...mous]);
  };

  const updateMouStatus = (id: number, status: string, category: string) => {
    setMous(prev => prev.map(mou => 
      mou.id === id ? { ...mou, status, category } : mou
    ));
  };

  const updateProfile = (newData: any) => setUserProfile(newData);

  return (
    <DashboardContext.Provider value={{ 
      internships, addInternship, 
      projects, addProject, 
      mous, addMoU, updateMouStatus,
      userProfile, updateProfile 
    }}>
      {children}
    </DashboardContext.Provider>
  );
};

// --- REUSABLE HEADER ---
const Header = ({ title, back = false, actionIcon, onAction }: any) => {
  const navigation = useNavigation<any>();
  return (
    <View style={styles.header}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <TouchableOpacity onPress={() => back ? navigation.goBack() : navigation.openDrawer()} style={styles.headerBtn}>
          <Ionicons name={back ? "arrow-back" : "menu"} size={26} color={COLORS.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{title}</Text>
      </View>
      {actionIcon && (
        <TouchableOpacity onPress={onAction} style={styles.headerBtn}>
          <Ionicons name={actionIcon} size={24} color={COLORS.primary} />
        </TouchableOpacity>
      )}
    </View>
  );
};

// --- MOU DETAIL SCREEN ---
// --- MOU DETAIL SCREEN (UPDATED WITH SIGNATURE FUNCTIONALITY) ---
function MoUDetailScreen({ route }: any) {
  const navigation = useNavigation();
  const { mou } = route.params;
  const { updateMouStatus } = useContext(DashboardContext);
  const [loading, setLoading] = useState(false);
  const [industrySignature, setIndustrySignature] = useState('');
  const [universitySignature, setUniversitySignature] = useState('');
  const [industrySignatory, setIndustrySignatory] = useState(mou.industrySignatory || '');
  const [universitySignatory, setUniversitySignatory] = useState(mou.universitySignatory || '');

  useEffect(() => {
    // Load signatures from backend
    fetchSignatures();
  }, []);

  const fetchSignatures = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://10.0.2.2:5000/api/mou/${mou._id || mou.id}`);
      const data = await response.json();
      
      if (data.industrySignatureImage) {
        setIndustrySignature(data.industrySignatureImage);
      }
      if (data.universitySignatureImage) {
        setUniversitySignature(data.universitySignatureImage);
      }
      if (data.industrySignatoryName) {
        setIndustrySignatory(data.industrySignatoryName);
      }
      if (data.universitySignatoryName) {
        setUniversitySignatory(data.universitySignatoryName);
      }
    } catch (error) {
      console.error('Error fetching signatures:', error);
    } finally {
      setLoading(false);
    }
  };

  const uploadSignature = async (type: 'industry' | 'university') => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (!permissionResult.granted) {
        Alert.alert('Permission Required', 'We need access to your photos to upload signatures.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 1],
        quality: 0.8,
        base64: true,
      });

      if (!result.canceled) {
        Alert.prompt(
          'Signatory Details',
          'Enter signatory name:',
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Save',
              onPress: async (signatoryName) => {
                if (!signatoryName) {
                  Alert.alert('Error', 'Signatory name is required');
                  return;
                }

                const signatureImage = `data:image/jpeg;base64,${result.assets[0].base64}`;
                const today = new Date().toISOString().split('T')[0];
                
                // Prepare data for backend
                const signatureData = {
                  [type === 'industry' ? 'industrySignatureImage' : 'universitySignatureImage']: signatureImage,
                  [type === 'industry' ? 'industrySignatoryName' : 'universitySignatoryName']: signatoryName,
                  [type === 'industry' ? 'industrySignedDate' : 'universitySignedDate']: today,
                  [type === 'industry' ? 'industrySignatureStatus' : 'universitySignatureStatus']: 'signed'
                };

                // Send to backend
                const response = await fetch(`http://10.0.2.2:5000/api/mou/${mou._id || mou.id}/add-signature`, {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                  },
                  body: JSON.stringify(signatureData),
                });

                const result = await response.json();
                
                if (response.ok) {
                  Alert.alert('Success', 'Signature uploaded successfully!');
                  
                  // Update local state
                  if (type === 'industry') {
                    setIndustrySignature(signatureImage);
                    setIndustrySignatory(signatoryName);
                  } else {
                    setUniversitySignature(signatureImage);
                    setUniversitySignatory(signatoryName);
                  }
                } else {
                  Alert.alert('Error', result.message || 'Failed to upload signature');
                }
              },
            },
          ],
          'plain-text'
        );
      }
    } catch (error) {
      console.error('Error uploading signature:', error);
      Alert.alert('Error', 'Failed to upload signature');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return COLORS.success;
      case 'Draft': return COLORS.warning;
      case 'Expired': return COLORS.danger;
      default: return COLORS.textLight;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'active': return COLORS.success;
      case 'draft': return COLORS.warning;
      case 'expired': return COLORS.danger;
      default: return COLORS.textLight;
    }
  };

  if (loading) {
    return (
      <View style={styles.screenContainer}>
        <Header title="MoU Details" back={true} />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text>Loading MoU details...</Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screenContainer}>
      <Header title="MoU Details" back={true} />
      
      {/* Header Section */}
      <View style={styles.mouDetailHeader}>
        <View style={styles.mouDetailLogoRow}>
          <Image source={{ uri: mou.universityLogo }} style={styles.mouDetailLogo} />
          <Ionicons name="swap-horizontal" size={24} color={COLORS.primary} />
          <Image source={{ uri: mou.industryLogo }} style={styles.mouDetailLogo} />
        </View>
        
        <View style={[styles.statusBadge, { backgroundColor: getCategoryColor(mou.category) + '20' }]}>
          <View style={[styles.statusDot, { backgroundColor: getStatusColor(mou.status) }]} />
          <Text style={[styles.statusText, { color: getStatusColor(mou.status) }]}>{mou.status}</Text>
        </View>
        
        <Text style={styles.mouDetailNumber}>{mou.mouNumber}</Text>
        <Text style={styles.mouDetailTitle}>{mou.title}</Text>
        
        <View style={styles.mouDetailInfoRow}>
          <View style={styles.mouDetailInfo}>
            <Ionicons name="business" size={16} color={COLORS.primary} />
            <Text style={styles.mouDetailInfoText}>{mou.university}</Text>
          </View>
          <View style={styles.mouDetailInfo}>
            <Ionicons name="location" size={16} color={COLORS.primary} />
            <Text style={styles.mouDetailInfoText}>{mou.dept}</Text>
          </View>
        </View>
      </View>

      {/* Details Section */}
      <View style={styles.detailSection}>
        <Text style={styles.sectionTitle}>Agreement Details</Text>
        
        <View style={styles.detailGrid}>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Type</Text>
            <Text style={styles.detailValue}>{mou.type}</Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Duration</Text>
            <Text style={styles.detailValue}>{mou.duration}</Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Start Date</Text>
            <Text style={styles.detailValue}>{mou.startDate}</Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>End Date</Text>
            <Text style={styles.detailValue}>{mou.endDate}</Text>
          </View>
        </View>
      </View>

      {/* Description */}
      <View style={styles.detailSection}>
        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.descriptionText}>{mou.description}</Text>
      </View>

      {/* Objectives */}
      <View style={styles.detailSection}>
        <Text style={styles.sectionTitle}>Objectives</Text>
        {mou.objectives?.map((objective: string, index: number) => (
          <View key={index} style={styles.listItem}>
            <Ionicons name="checkmark-circle" size={16} color={COLORS.success} />
            <Text style={styles.listText}>{objective}</Text>
          </View>
        ))}
      </View>

      {/* Terms & Conditions */}
      <View style={styles.detailSection}>
        <Text style={styles.sectionTitle}>Terms & Conditions</Text>
        {mou.terms?.map((term: string, index: number) => (
          <View key={index} style={styles.listItem}>
            <Ionicons name="document-text" size={16} color={COLORS.primary} />
            <Text style={styles.listText}>{term}</Text>
          </View>
        ))}
      </View>

      {/* Digital Signatures Section */}
      <View style={styles.detailSection}>
        <Text style={styles.sectionTitle}>Digital Signatures</Text>
        
        <View style={styles.signatureContainer}>
          {/* Industry Signature */}
          <View style={styles.signatureBox}>
            <Text style={styles.signatureLabel}>Company Partner</Text>
            <Text style={styles.signatureName}>{industrySignatory}</Text>
            <Text style={styles.signatureRole}>Tech Solutions</Text>
            
            {industrySignature ? (
              <Image source={{ uri: industrySignature }} style={styles.signatureImage} />
            ) : (
              <TouchableOpacity 
                style={styles.addSignatureBtn}
                onPress={() => uploadSignature('industry')}
              >
                <Ionicons name="add-circle-outline" size={30} color={COLORS.primary} />
                <Text style={styles.addSignatureBtnText}>Upload Company Signature</Text>
              </TouchableOpacity>
            )}
            <View style={styles.signatureDate}>
              <Text style={styles.signatureDateText}>
                {mou.startDate ? `Date: ${mou.startDate}` : 'Date: To be signed'}
              </Text>
            </View>
          </View>

          {/* University Signature */}
          <View style={styles.signatureBox}>
            <Text style={styles.signatureLabel}>University</Text>
            <Text style={styles.signatureName}>{universitySignatory}</Text>
            <Text style={styles.signatureRole}>{mou.university}</Text>
            
            {universitySignature ? (
              <Image source={{ uri: universitySignature }} style={styles.signatureImage} />
            ) : (
              <TouchableOpacity 
                style={styles.addSignatureBtn}
                onPress={() => uploadSignature('university')}
              >
                <Ionicons name="add-circle-outline" size={30} color={COLORS.primary} />
                <Text style={styles.addSignatureBtnText}>Upload University Signature</Text>
              </TouchableOpacity>
            )}
            <View style={styles.signatureDate}>
              <Text style={styles.signatureDateText}>
                {mou.startDate ? `Date: ${mou.startDate}` : 'Date: To be signed'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Contact Information */}
      <View style={styles.detailSection}>
        <Text style={styles.sectionTitle}>Contact Information</Text>
        <View style={styles.contactInfo}>
          <Ionicons name="person" size={16} color={COLORS.primary} />
          <Text style={styles.contactText}>{mou.contactPerson}</Text>
        </View>
        <View style={styles.contactInfo}>
          <Ionicons name="mail" size={16} color={COLORS.primary} />
          <Text style={styles.contactText}>{mou.contactEmail}</Text>
        </View>
        <View style={styles.contactInfo}>
          <Ionicons name="call" size={16} color={COLORS.primary} />
          <Text style={styles.contactText}>{mou.contactPhone}</Text>
        </View>
      </View>

      {/* Action Buttons */}
      {mou.status === 'Draft' && (
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={[styles.actionBtn, { backgroundColor: COLORS.success }]}
            onPress={() => {
              updateMouStatus(mou.id, 'Active', 'active');
              navigation.goBack();
            }}
          >
            <Ionicons name="checkmark-circle" size={20} color={COLORS.white} />
            <Text style={styles.actionBtnText}>Activate MoU</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.actionBtn, { backgroundColor: COLORS.danger }]}
            onPress={() => {
              Alert.alert(
                "Delete MoU",
                "Are you sure you want to delete this draft?",
                [
                  { text: "Cancel", style: "cancel" },
                  { 
                    text: "Delete", 
                    style: "destructive",
                    onPress: () => navigation.goBack()
                  }
                ]
              );
            }}
          >
            <Ionicons name="trash" size={20} color={COLORS.white} />
            <Text style={styles.actionBtnText}>Delete Draft</Text>
          </TouchableOpacity>
        </View>
      )}

      {mou.status === 'Active' && mou.nextReview && (
        <View style={styles.reviewNotice}>
          <Ionicons name="calendar" size={20} color={COLORS.warning} />
          <Text style={styles.reviewText}>Next Review: {mou.nextReview}</Text>
        </View>
      )}
    </ScrollView>
  );
}
// --- MOU SCREEN WITH TABS ---
// --- MOU SCREEN WITH TABS ---
function MoUScreen() {
  const navigation = useNavigation<any>();
  const [activeTab, setActiveTab] = useState<'active' | 'draft' | 'expired'>('active');
  const [mous, setMous] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMoUs = async () => {
      try {
        setLoading(true);
        const res = await fetch("http://10.0.2.2:5000/api/mou/all");
        
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        const data = await res.json();
        console.log("✅ Data received from backend:", data);
        setMous(data);
      } catch (error) {
        console.log("❌ Fetch error:", error);
        Alert.alert("Error", "Failed to load MoUs");
      } finally {
        setLoading(false);
      }
    };
    
    loadMoUs();
  }, []);

  const filteredMous = mous.filter(mou => {
    // Make sure your backend returns 'category' field
    if (activeTab === 'active') return mou.category === 'active' || mou.status === 'Active';
    if (activeTab === 'draft') return mou.category === 'draft' || mou.status === 'Draft';
    if (activeTab === 'expired') return mou.category === 'expired' || mou.status === 'Expired';
    return true;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return COLORS.success;
      case 'Draft': return COLORS.warning;
      case 'Expired': return COLORS.danger;
      default: return COLORS.textLight;
    }
  };

  const getStatusCount = (category: string) => {
    return mous.filter(mou => mou.category === category).length;
  };

  if (loading) {
    return (
      <View style={styles.screenContainer}>
        <Header title="MoU Management" back={true} />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text>Loading MoUs...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.screenContainer}>
      <Header title="MoU Management" back={true} />
     
      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'active' && styles.activeTab]}
          onPress={() => setActiveTab('active')}
        >
          <Text style={[styles.tabText, activeTab === 'active' && styles.activeTabText]}>
            Active ({getStatusCount('active')})
          </Text>
        </TouchableOpacity>
       
        <TouchableOpacity
          style={[styles.tab, activeTab === 'draft' && styles.activeTab]}
          onPress={() => setActiveTab('draft')}
        >
          <Text style={[styles.tabText, activeTab === 'draft' && styles.activeTabText]}>
            Draft ({getStatusCount('draft')})
          </Text>
        </TouchableOpacity>
       
        <TouchableOpacity
          style={[styles.tab, activeTab === 'expired' && styles.activeTab]}
          onPress={() => setActiveTab('expired')}
        >
          <Text style={[styles.tabText, activeTab === 'expired' && styles.activeTabText]}>
            Expired ({getStatusCount('expired')})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Create Button */}
      <View style={{ padding: 16, paddingBottom: 0 }}>
        <TouchableOpacity
          style={styles.createButton}
          onPress={() => navigation.navigate('CreateMoU')}
        >
          <Ionicons name="add-circle" size={22} color={COLORS.white} />
          <Text style={styles.createButtonText}>Create New MoU</Text>
        </TouchableOpacity>
      </View>

      {/* MoU List */}
      <FlatList
        data={filteredMous}
        keyExtractor={item => item._id || item.id.toString()} // Use _id for MongoDB
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.mouCard}
            onPress={() => navigation.navigate('MoUDetail', { mou: item })}
          >
            {/* Header with Logos */}
            <View style={styles.mouCardHeader}>
              <View style={styles.mouLogoRow}>
                <Image source={{ uri: item.universityLogo }} style={styles.mouSmallLogo} />
                <Text style={styles.mouVersus}>×</Text>
                <Image source={{ uri: item.industryLogo || userProfile.logo }} style={styles.mouSmallLogo} />
              </View>
             
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '20' }]}>
                <View style={[styles.statusDot, { backgroundColor: getStatusColor(item.status) }]} />
                <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>{item.status}</Text>
              </View>
            </View>

            {/* Content */}
            <Text style={styles.mouCardNumber}>{item.mouNumber || `MOU-${item._id}`}</Text>
            <Text style={styles.mouCardTitle}>{item.title}</Text>
           
            <View style={styles.mouCardInfo}>
              <View style={styles.mouCardInfoItem}>
                <Ionicons name="business" size={14} color={COLORS.primary} />
                <Text style={styles.mouCardInfoText}>{item.university}</Text>
              </View>
              <View style={styles.mouCardInfoItem}>
                <Ionicons name="location" size={14} color={COLORS.primary} />
                <Text style={styles.mouCardInfoText}>{item.department || item.dept}</Text>
              </View>
            </View>

            {/* Footer */}
            <View style={styles.mouCardFooter}>
              <View style={styles.mouCardDates}>
                <Text style={styles.mouCardDateLabel}>Start: {item.startDate}</Text>
                <Text style={styles.mouCardDateLabel}>End: {item.endDate}</Text>
              </View>
             
              <TouchableOpacity
                style={styles.viewDetailsBtn}
                onPress={() => navigation.navigate('MoUDetail', { mou: item })}
              >
                <Text style={styles.viewDetailsText}>View Details</Text>
                <Ionicons name="chevron-forward" size={16} color={COLORS.primary} />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="document-text" size={60} color={COLORS.border} />
            <Text style={styles.emptyStateText}>No {activeTab} MoUs found</Text>
            <Text style={styles.emptyStateSubtext}>
              {activeTab === 'active'
                ? "Active MoUs will appear here"
                : activeTab === 'draft'
                ? "Create a new MoU draft to get started"
                : "Expired MoUs will appear here"}
            </Text>
          </View>
        }
      />
    </View>
  );
}

const handleCreate = async () => {
  if (!formData.dept || !formData.type || !formData.title) {
    Alert.alert("Missing Information", "Please fill all required fields");
    return;
  }

  // Prepare data for backend
  const mouData = {
    title: formData.title,
    university: formData.university,
    department: formData.dept,
    type: formData.type,
    duration: formData.duration,
    description: formData.description,
    objectives: formData.objectives.split('\n').filter(obj => obj.trim()),
    terms: formData.terms.split('\n').filter(term => term.trim()),
    contactPerson: formData.contactPerson,
    contactEmail: formData.contactEmail,
    contactPhone: formData.contactPhone,
    status: "Draft",
    category: "draft",
    // Add industry partner info if needed
    industryPartner: userProfile.name,
    industryLogo: userProfile.logo
  };

  try {
    // Make API call to backend
    const response = await fetch("http://10.0.2.2:5000/api/mou/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(mouData),
    });

    const result = await response.json();

    if (response.ok) {
      Alert.alert(
        "MoU Created",
        "Draft MoU has been created successfully",
        [{ text: "OK", onPress: () => navigation.goBack() }]
      );
    } else {
      Alert.alert("Error", result.message || "Failed to create MoU");
    }
  } catch (error) {
    console.error("Create MoU error:", error);
    Alert.alert("Error", "Failed to connect to server");
  }
};
// --- CREATE MOU SCREEN ---
function CreateMoUScreen() {
  const navigation = useNavigation();
  const { addMoU, userProfile } = useContext(DashboardContext);
  const [formData, setFormData] = useState({

    university: "Riphah International University",
    dept: "",
    type: "",
    duration: "1 Year",
    title: "",
    description: "",
    objectives: "",
    terms: "",
    contactPerson: "",
    contactEmail: "",
    contactPhone: ""
  });

 /* const handleCreate = () => {
    if (!formData.dept || !formData.type || !formData.title) {
      Alert.alert("Missing Information", "Please fill all required fields");
      return;
    }

    const mouData = {
      ...formData,
      objectives: formData.objectives.split('\n').filter(obj => obj.trim()),
      terms: formData.terms.split('\n').filter(term => term.trim()),
    };

    addMoU(mouData);
    Alert.alert(
      "MoU Created",
      "Draft MoU has been created successfully",
      [{ text: "OK", onPress: () => navigation.goBack() }]
    );
  };*/

  const handleCreate = async () => {
  if (!formData.dept || !formData.type || !formData.title) {
    Alert.alert("Missing Information", "Please fill all required fields");
    return;
  }

  // Calculate dates based on duration
  const getDatesFromDuration = (duration) => {
    const startDate = new Date().toISOString().split('T')[0];
    
    let endDate = new Date();
    if (duration === "6 Months") endDate.setMonth(endDate.getMonth() + 6);
    else if (duration === "1 Year") endDate.setFullYear(endDate.getFullYear() + 1);
    else if (duration === "2 Years") endDate.setFullYear(endDate.getFullYear() + 2);
    else if (duration === "3 Years") endDate.setFullYear(endDate.getFullYear() + 3);
    else if (duration === "5 Years") endDate.setFullYear(endDate.getFullYear() + 5);
    else endDate.setFullYear(endDate.getFullYear() + 1); // Default 1 year
    
    return {
      startDate,
      endDate: endDate.toISOString().split('T')[0]
    };
  };

  const dates = getDatesFromDuration(formData.duration);

  // Prepare data for backend
  const mouData = {
    title: formData.title,
    university: formData.university,
    department: formData.dept,
    type: formData.type,
    duration: formData.duration,
    description: formData.description,
    objectives: formData.objectives.split('\n').filter(obj => obj.trim()),
    terms: formData.terms.split('\n').filter(term => term.trim()),
    contactPerson: formData.contactPerson,
    contactEmail: formData.contactEmail,
    contactPhone: formData.contactPhone,
    status: "Draft",
    category: "draft",
    industryPartner: userProfile.name,
    industryLogo: userProfile.logo,
    
    // ADD THESE REQUIRED FIELDS:
    companyName: userProfile.companyName || userProfile.name,
    address: userProfile.address || "Not specified",
    startDate: dates.startDate,
    endDate: dates.endDate,
    universityLogo: "https://www.riphah.edu.pk/wp-content/uploads/2023/01/cropped-Riphah-logo.png"
  };

  console.log("Sending data to backend:", JSON.stringify(mouData, null, 2));

  try {
    // Make API call to backend
    const response = await fetch("http://10.0.2.2:5000/api/mou/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(mouData),
    });

    const result = await response.json();
    console.log("Backend response:", result);

    if (response.ok) {
      Alert.alert(
        "MoU Created",
        "Draft MoU has been created successfully",
        [{ text: "OK", onPress: () => navigation.goBack() }]
      );
    } else {
      Alert.alert("Error", result.message || "Failed to create MoU");
    }
  } catch (error) {
    console.error("Create MoU error:", error);
    Alert.alert("Error", "Failed to connect to server");
  }
};
  return (
    <ScrollView style={styles.screenContainer}>
      <Header title="Create New MoU" back={true} />
      
      <View style={styles.formContainer}>
        {/* Partner Logos */}
        <View style={styles.partnerLogos}>
          <View style={styles.logoContainer}>
            <Image source={{ uri: userProfile.logo }} style={styles.partnerLogo} />
            <Text style={styles.partnerLabel}>Your Company</Text>
          </View>
          <Ionicons name="swap-horizontal" size={24} color={COLORS.primary} />
          <View style={styles.logoContainer}>
            <Image source={{ uri: "https://www.riphah.edu.pk/wp-content/uploads/2023/01/cropped-Riphah-logo.png" }} style={styles.partnerLogo} />
            <Text style={styles.partnerLabel}>University Partner</Text>
          </View>
        </View>

        <Text style={styles.formLabel}>University *</Text>
        <View style={styles.universityPicker}>
          {["Riphah International University", "NUST University", "LUMS University", "Other"].map(uni => (
            <TouchableOpacity
              key={uni}
              style={[
                styles.universityOption,
                formData.university === uni && styles.universityOptionActive
              ]}
              onPress={() => setFormData({...formData, university: uni})}
            >
              <Text style={[
                styles.universityOptionText,
                formData.university === uni && styles.universityOptionTextActive
              ]}>{uni}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.formLabel}>Department *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Software Engineering Department"
          value={formData.dept}
          onChangeText={text => setFormData({...formData, dept: text})}
        />

        <Text style={styles.formLabel}>Agreement Type *</Text>
        <View style={styles.typeGrid}>
          {["Research Collaboration", "Training & Placement", "Technology Transfer", "Student Internships", "Faculty Exchange"].map(type => (
            <TouchableOpacity
              key={type}
              style={[
                styles.typeOption,
                formData.type === type && styles.typeOptionActive
              ]}
              onPress={() => setFormData({...formData, type})}
            >
              <Text style={[
                styles.typeOptionText,
                formData.type === type && styles.typeOptionTextActive
              ]}>{type}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.formLabel}>Duration *</Text>
        <View style={styles.durationGrid}>
          {["6 Months", "1 Year", "2 Years", "3 Years", "5 Years"].map(duration => (
            <TouchableOpacity
              key={duration}
              style={[
                styles.durationOption,
                formData.duration === duration && styles.durationOptionActive
              ]}
              onPress={() => setFormData({...formData, duration})}
            >
              <Text style={[
                styles.durationOptionText,
                formData.duration === duration && styles.durationOptionTextActive
              ]}>{duration}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.formLabel}>Agreement Title *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Industry-Academia Research Collaboration Agreement"
          value={formData.title}
          onChangeText={text => setFormData({...formData, title: text})}
        />

        <Text style={styles.formLabel}>Description</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Brief description of the collaboration..."
          value={formData.description}
          onChangeText={text => setFormData({...formData, description: text})}
          multiline
          numberOfLines={3}
        />

        <Text style={styles.formLabel}>Objectives (One per line)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="• Joint research publications\n• Student internship programs\n• Faculty exchange programs"
          value={formData.objectives}
          onChangeText={text => setFormData({...formData, objectives: text})}
          multiline
          numberOfLines={4}
        />

        <Text style={styles.formLabel}>Terms & Conditions (One per line)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="• Duration: 2 years renewable\n• Intellectual property shared 60-40\n• Minimum 10 internships per year"
          value={formData.terms}
          onChangeText={text => setFormData({...formData, terms: text})}
          multiline
          numberOfLines={4}
        />

        <Text style={styles.sectionTitle}>Contact Information</Text>
        
        <Text style={styles.formLabel}>Contact Person</Text>
        <TextInput
          style={styles.input}
          placeholder="University liaison officer name"
          value={formData.contactPerson}
          onChangeText={text => setFormData({...formData, contactPerson: text})}
        />

        <Text style={styles.formLabel}>Contact Email</Text>
        <TextInput
          style={styles.input}
          placeholder="liaison@university.edu.pk"
          value={formData.contactEmail}
          onChangeText={text => setFormData({...formData, contactEmail: text})}
          keyboardType="email-address"
        />

        <Text style={styles.formLabel}>Contact Phone</Text>
        <TextInput
          style={styles.input}
          placeholder="+92 300 0000000"
          value={formData.contactPhone}
          onChangeText={text => setFormData({...formData, contactPhone: text})}
          keyboardType="phone-pad"
        />

        <TouchableOpacity style={styles.primaryButton} onPress={handleCreate}>
          <Text style={styles.primaryButtonText}>Create MoU Draft</Text>
        </TouchableOpacity>

        <Text style={styles.formHint}>
          * Required fields. The MoU will be created as a draft and can be activated after review.
        </Text>
      </View>
    </ScrollView>
  );
}

// --- HOME SCREEN (Updated with MoU Stats) ---
// --- HOME SCREEN (Updated with MoU Stats) ---
// --- HOME SCREEN (Updated with MoU Stats) ---
function HomeScreen() {
  const navigation = useNavigation<any>();
  const { internships, projects, mous: mockMous, userProfile } = useContext(DashboardContext);
  const [realMous, setRealMous] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mouStats, setMouStats] = useState({
    active: 0,
    draft: 0,
    expiringSoon: 0,
    total: 0
  });

  useEffect(() => {
    const fetchRecentMous = async () => {
      try {
        setLoading(true);
        const res = await fetch("http://10.0.2.2:5000/api/mou/all");
        
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        const data = await res.json();
        console.log("✅ Dashboard - MoUs received from backend:", data);
        setRealMous(data);
        
        // Calculate statistics from REAL data
        calculateMouStats(data);
      } catch (error) {
        console.log("❌ Dashboard - Fetch error:", error);
        // If API fails, fall back to mock data
        setRealMous(mockMous);
        calculateMouStats(mockMous);
      } finally {
        setLoading(false);
      }
    };
    
    fetchRecentMous();
  }, []);

  // Function to calculate MoU statistics
  const calculateMouStats = (mousData) => {
    let activeCount = 0;
    let draftCount = 0;
    let expiringSoonCount = 0;
    const today = new Date();
    
    mousData.forEach(mou => {
      // Check status first
      if (mou.status === 'Active' || mou.category === 'active') {
        activeCount++;
        
        // Check if expiring soon (within 30 days)
        if (mou.endDate) {
          try {
            const endDate = new Date(mou.endDate);
            const timeDiff = endDate.getTime() - today.getTime();
            const daysDiff = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
            
            if (daysDiff > 0 && daysDiff <= 30) {
              expiringSoonCount++;
            }
          } catch (error) {
            console.log("Error parsing date:", mou.endDate);
          }
        }
      } else if (mou.status === 'Draft' || mou.category === 'draft') {
        draftCount++;
      }
      // Note: Expired MoUs are not counted separately here
    });
    
    setMouStats({
      active: activeCount,
      draft: draftCount,
      expiringSoon: expiringSoonCount,
      total: mousData.length
    });
  };

  // Use real MoUs from backend, fall back to mock data if realMous is empty
  const displayMous = realMous.length > 0 ? realMous : mockMous;

  if (loading) {
    return (
      <View style={styles.screenContainer}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
        <View style={styles.header}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity onPress={() => navigation.openDrawer()}>
              <Image source={{ uri: userProfile.logo }} style={styles.headerAvatar} />
            </TouchableOpacity>
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.greetingText}>Welcome back,</Text>
              <Text style={styles.headerTitle}>{userProfile.name}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate("AIChatbot")} style={styles.aiFab}>
            <Ionicons name="sparkles" size={20} color={COLORS.white} />
          </TouchableOpacity>
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text>Loading Dashboard...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.screenContainer}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity onPress={() => navigation.openDrawer()}>
            <Image source={{ uri: userProfile.logo }} style={styles.headerAvatar} />
          </TouchableOpacity>
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.greetingText}>Welcome back,</Text>
            <Text style={styles.headerTitle}>{userProfile.name}</Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate("AIChatbot")} style={styles.aiFab}>
          <Ionicons name="sparkles" size={20} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{internships.length}</Text>
            <Text style={styles.statLabel}>Internships</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{projects.length}</Text>
            <Text style={styles.statLabel}>Projects</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{mouStats.total}</Text>
            <Text style={styles.statLabel}>MoUs</Text>
          </View>
        </View>

        {/* MoU Status Overview - NOW SHOWING REAL DATA FROM DATABASE */}
        <View style={styles.mouOverview}>
          <Text style={styles.sectionHeader}>MoU Status</Text>
          <View style={styles.mouStatusGrid}>
            <View style={[styles.mouStatusCard, { backgroundColor: '#DEF7EC' }]}>
              <Text style={[styles.mouStatusNumber, { color: COLORS.success }]}>{mouStats.active}</Text>
              <Text style={styles.mouStatusLabel}>Active</Text>
            </View>
            <View style={[styles.mouStatusCard, { backgroundColor: '#FEF3C7' }]}>
              <Text style={[styles.mouStatusNumber, { color: COLORS.warning }]}>{mouStats.draft}</Text>
              <Text style={styles.mouStatusLabel}>Draft</Text>
            </View>
            <View style={[styles.mouStatusCard, { backgroundColor: '#FEE2E2' }]}>
              <Text style={[styles.mouStatusNumber, { color: COLORS.danger }]}>{mouStats.expiringSoon}</Text>
              <Text style={styles.mouStatusLabel}>Expiring Soon</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <Text style={styles.sectionHeader}>Quick Actions</Text>
        <View style={styles.actionGrid}>
          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate("InternshipsMain")}>
            <View style={[styles.actionIcon, { backgroundColor: COLORS.accent }]}>
              <Ionicons name="briefcase" size={28} color={COLORS.primary} />
            </View>
            <Text style={styles.actionTitle}>Internships</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate("ManageProjects")}>
            <View style={[styles.actionIcon, { backgroundColor: COLORS.accent }]}>
              <Ionicons name="flask" size={28} color={COLORS.primary} />
            </View>
            <Text style={styles.actionTitle}>Projects</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate("MoUs")}>
            <View style={[styles.actionIcon, { backgroundColor: COLORS.accent }]}>
              <Ionicons name="document-text" size={28} color={COLORS.primary} />
            </View>
            <Text style={styles.actionTitle}>MoUs</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate("CreateMoU")}>
            <View style={[styles.actionIcon, { backgroundColor: COLORS.accent }]}>
              <Ionicons name="add-circle" size={28} color={COLORS.primary} />
            </View>
            <Text style={styles.actionTitle}>New MoU</Text>
          </TouchableOpacity>
        </View>

        {/* Recent MoUs - Now showing REAL MoUs from database */}
        {displayMous.length > 0 && (
          <View style={styles.recentSection}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionHeader}>Recent MoUs</Text>
              <TouchableOpacity onPress={() => navigation.navigate("MoUs")}>
                <Text style={styles.seeAllText}>See All</Text>
              </TouchableOpacity>
            </View>
            {displayMous.slice(0, 3).map(mou => (
              <TouchableOpacity 
                key={mou._id || mou.id} 
                style={styles.recentMouCard}
                onPress={() => navigation.navigate('MoUDetail', { mou })}
              >
                <View style={styles.recentMouHeader}>
                  <View style={styles.recentMouLogos}>
                    <Image 
                      source={{ uri: mou.universityLogo || "https://www.riphah.edu.pk/wp-content/uploads/2023/01/cropped-Riphah-logo.png" }} 
                      style={styles.recentMouLogo} 
                    />
                    <Text style={styles.recentMouX}>×</Text>
                    <Image 
                      source={{ uri: mou.industryLogo || userProfile.logo }} 
                      style={styles.recentMouLogo} 
                    />
                  </View>
                  <View style={[
                    styles.recentMouStatus, 
                    { 
                      backgroundColor: (mou.category === 'active' || mou.status === 'Active') ? '#DEF7EC' : 
                                      (mou.category === 'draft' || mou.status === 'Draft') ? '#FEF3C7' : '#FEE2E2' 
                    }
                  ]}>
                    <Text style={[
                      styles.recentMouStatusText,
                      { 
                        color: (mou.category === 'active' || mou.status === 'Active') ? COLORS.success : 
                               (mou.category === 'draft' || mou.status === 'Draft') ? COLORS.warning : COLORS.danger 
                      }
                    ]}>
                      {mou.status || (mou.category === 'active' ? 'Active' : mou.category === 'draft' ? 'Draft' : 'Expired')}
                    </Text>
                  </View>
                </View>
                <Text style={styles.recentMouTitle} numberOfLines={1}>{mou.title}</Text>
                <Text style={styles.recentMouUni}>{mou.university}</Text>
                <View style={styles.recentMouFooter}>
                  <Text style={styles.recentMouDate}>Ends: {mou.endDate || "N/A"}</Text>
                  <Ionicons name="chevron-forward" size={16} color={COLORS.textLight} />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
// --- PROFILE SCREEN ---
function ProfileScreen() {
  const navigation = useNavigation();
  const { userProfile, updateProfile } = useContext(DashboardContext);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ ...userProfile });

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled) {
      setFormData({ ...formData, logo: result.assets[0].uri });
    }
  };

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      updateProfile(formData);
      setLoading(false);
      Alert.alert("Success", "Profile updated successfully!");
    }, 1000);
  };

  return (
    <View style={styles.screenContainer}>
      <Header title="Company Profile" back={true} />
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.profileHeaderCard}>
          <TouchableOpacity onPress={pickImage} style={styles.imageWrapper}>
            <Image source={{ uri: formData.logo }} style={styles.profileBigImage} />
            <View style={styles.cameraBtn}>
              <Ionicons name="camera" size={16} color="#fff" />
            </View>
          </TouchableOpacity>
          <Text style={styles.profileName}>{formData.name}</Text>
          <View style={styles.activeTag}>
            <Text style={styles.activeTagText}>Verified Partner</Text>
          </View>
        </View>
        <View style={styles.formContainer}>
          <Text style={styles.sectionHeader}>Company Information</Text>
          <Text style={styles.formLabel}>Company Name</Text>
          <TextInput style={styles.input} value={formData.name} onChangeText={(t) => setFormData({ ...formData, name: t })} />
          <Text style={styles.formLabel}>Industry Sector</Text>
          <TextInput style={styles.input} value={formData.industry} onChangeText={(t) => setFormData({ ...formData, industry: t })} />
          <Text style={styles.formLabel}>Website</Text>
          <TextInput style={styles.input} value={formData.website} onChangeText={(t) => setFormData({ ...formData, website: t })} keyboardType="url" />
          <Text style={styles.formLabel}>About Us</Text>
          <TextInput style={[styles.input, styles.textArea]} value={formData.about} onChangeText={(t) => setFormData({ ...formData, about: t })} multiline numberOfLines={4} />
          <Text style={styles.sectionHeader}>Contact Details</Text>
          <Text style={styles.formLabel}>Email Address</Text>
          <TextInput style={styles.input} value={formData.email} onChangeText={(t) => setFormData({ ...formData, email: t })} keyboardType="email-address" />
          <Text style={styles.formLabel}>Phone Number</Text>
          <TextInput style={styles.input} value={formData.phone} onChangeText={(t) => setFormData({ ...formData, phone: t })} keyboardType="phone-pad" />
          <Text style={styles.formLabel}>Address</Text>
          <TextInput style={styles.input} value={formData.address} onChangeText={(t) => setFormData({ ...formData, address: t })} />
          <TouchableOpacity style={styles.primaryButton} onPress={handleSave} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryButtonText}>Save Changes</Text>}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

// --- INTERNSHIPS MAIN SCREEN ---
function InternshipsMainScreen() {
  const navigation = useNavigation<any>();
  const { internships } = useContext(DashboardContext);
  return (
    <View style={styles.screenContainer}>
      <Header title="Internships" back={true} />
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <TouchableOpacity style={styles.createButton} onPress={() => navigation.navigate("PostNewInternship")}>
          <Ionicons name="add-circle" size={24} color={COLORS.white} />
          <Text style={styles.createButtonText}>Post New Internship</Text>
        </TouchableOpacity>
        <Text style={styles.sectionHeader}>Active Listings</Text>
        {internships.map((item: any) => (
          <View key={item.id} style={styles.jobCard}>
            <Image source={{ uri: item.image }} style={styles.jobCardImage} />
            <View style={styles.jobCardContent}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={styles.jobCardTitle}>{item.title}</Text>
                <View style={styles.activeTag}><Text style={styles.activeTagText}>Active</Text></View>
              </View>
              <Text style={styles.jobCardCompany}>{item.company}</Text>
              <View style={styles.jobFooter}>
                <Text style={styles.jobDate}>Posted: {item.date}</Text>
                <Text style={styles.jobApps}>{item.applications} Applicants</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

// --- POST NEW INTERNSHIP SCREEN ---
function PostNewInternshipScreen() {
  const navigation = useNavigation();
  const { addInternship } = useContext(DashboardContext);
  const [title, setTitle] = useState("");
  const [skills, setSkills] = useState("");
  const [desc, setDesc] = useState("");
  const [image, setImage] = useState<string | null>(null);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 1,
    });
    if (!result.canceled) setImage(result.assets[0].uri);
  };

  const handlePublish = () => {
    if (!title.trim() || !skills.trim()) {
      Alert.alert("Missing Information", "Please fill required fields");
      return;
    }

    addInternship({
      title,
      company: "Tech Solutions",
      skills,
      image: image || "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
      description: desc
    });
    
    Alert.alert(
      "Success",
      "Internship posted successfully!",
      [{ text: "OK", onPress: () => navigation.goBack() }]
    );
  };

  return (
    <ScrollView style={styles.screenContainer}>
      <Header title="New Internship" back={true} />
      <View style={styles.formContainer}>
        <TouchableOpacity style={styles.bannerUpload} onPress={pickImage}>
          {image ? (
            <Image source={{ uri: image }} style={styles.uploadedBanner} />
          ) : (
            <View style={styles.uploadPlaceholder}>
              <Ionicons name="image-outline" size={40} color={COLORS.textLight} />
              <Text style={styles.uploadText}>Upload Cover Image</Text>
            </View>
          )}
        </TouchableOpacity>
        <Text style={styles.formLabel}>Job Title *</Text>
        <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="e.g. React Developer" />
        <Text style={styles.formLabel}>Skills *</Text>
        <TextInput style={styles.input} value={skills} onChangeText={setSkills} placeholder="e.g. JavaScript, React, TypeScript" />
        <Text style={styles.formLabel}>Description</Text>
        <TextInput style={[styles.input, styles.textArea]} value={desc} onChangeText={setDesc} placeholder="Responsibilities, requirements..." multiline />
        <TouchableOpacity style={styles.primaryButton} onPress={handlePublish}>
          <Text style={styles.primaryButtonText}>Publish Internship</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// --- MANAGE PROJECTS SCREEN ---
function ManageProjects() {
  const navigation = useNavigation<any>();
  const { projects } = useContext(DashboardContext);
  return (
    <View style={styles.screenContainer}>
      <Header title="Projects" back={true} />
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <TouchableOpacity style={styles.createButton} onPress={() => navigation.navigate("PostNewProject")}>
          <Ionicons name="add" size={24} color="#fff" />
          <Text style={styles.createButtonText}>Add New Project</Text>
        </TouchableOpacity>
        <Text style={styles.sectionHeader}>Current Projects</Text>
        {projects.map((item: any) => (
          <View key={item.id} style={styles.jobCard}>
            <Image source={{ uri: item.image }} style={styles.jobCardImage} />
            <View style={styles.jobCardContent}>
              <Text style={styles.jobCardTitle}>{item.title}</Text>
              <Text style={styles.jobCardCompany}>{item.type} Project</Text>
              <View style={styles.jobFooter}>
                <Text style={styles.jobDate}>Started: {item.date}</Text>
                <Text style={styles.jobApps}>{item.applications} Applications</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

// --- POST NEW PROJECT SCREEN ---
function PostNewProjectScreen() {
  const navigation = useNavigation();
  const { addProject } = useContext(DashboardContext);
  const [title, setTitle] = useState("");
  const [type, setType] = useState("Research");
  const [description, setDescription] = useState("");

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert("Missing Information", "Please enter project title");
      return;
    }

    addProject({
      title,
      type,
      image: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=600&q=80",
      description
    });
    
    Alert.alert(
      "Success",
      "Project added successfully!",
      [{ text: "OK", onPress: () => navigation.goBack() }]
    );
  };

  return (
    <ScrollView style={styles.screenContainer}>
      <Header title="New Project" back={true} />
      <View style={styles.formContainer}>
        <Text style={styles.formLabel}>Project Title *</Text>
        <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Project Title" />
        
        <Text style={styles.formLabel}>Project Type</Text>
        <View style={styles.typeGrid}>
          {["Research", "Development", "Training", "Consulting"].map(t => (
            <TouchableOpacity
              key={t}
              style={[
                styles.typeOption,
                type === t && styles.typeOptionActive
              ]}
              onPress={() => setType(t)}
            >
              <Text style={[
                styles.typeOptionText,
                type === t && styles.typeOptionTextActive
              ]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>
        
        <Text style={styles.formLabel}>Description</Text>
        <TextInput 
          style={[styles.input, styles.textArea]} 
          value={description} 
          onChangeText={setDescription} 
          placeholder="Project description, goals, timeline..." 
          multiline 
        />
        
        <TouchableOpacity style={styles.primaryButton} onPress={handleSave}>
          <Text style={styles.primaryButtonText}>Save Project</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// --- MESSAGES SCREEN ---
function MessagesScreen() {
  const navigation = useNavigation<any>();
  const [chats] = useState([
    { id: 1, name: "Internship Incharge", subtitle: "Riphah International University", time: "10:30 AM", msg: "We have approved the research grant proposal.", avatar: "https://ui-avatars.com/api/?name=RIU&background=193648&color=fff&size=256", unread: 2 },
    { id: 2, name: "Industry Liaison Incharge", subtitle: "Riphah International University", time: "Yesterday", msg: "When can we schedule the recruitment drive?", avatar: "https://ui-avatars.com/api/?name=ILI&background=2C5364&color=fff&size=256", unread: 0 },
  ]);

  return (
    <View style={styles.screenContainer}>
      <Header title="Messages" back={true} />
      <FlatList
        data={chats}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.chatListItem} onPress={() => navigation.navigate("ChatScreen", { contact: item })}>
            <Image source={{ uri: item.avatar }} style={styles.chatAvatar} />
            <View style={styles.chatContent}>
              <View style={styles.chatRow}>
                <Text style={styles.chatName}>{item.name}</Text>
                <Text style={styles.chatTime}>{item.time}</Text>
              </View>
              <Text style={styles.chatSubtitle}>{item.subtitle}</Text>
              <View style={styles.chatRow}>
                <Text style={[styles.chatMsg, item.unread > 0 && { fontWeight: 'bold', color: COLORS.text }]} numberOfLines={1}>{item.msg}</Text>
                {item.unread > 0 && <View style={styles.unreadBadge}><Text style={styles.unreadText}>{item.unread}</Text></View>}
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

// --- CHAT SCREEN ---
function ChatScreen({ route }: any) {
  const navigation = useNavigation();
  const { contact } = route.params || { contact: { name: "Industry Liaison Incharge", avatar: "https://ui-avatars.com/api/?name=ILI&background=2C5364&color=fff&size=256" } };
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! How can we help you?", sender: "them", time: "10:00 AM" },
    { id: 2, text: "I'd like to discuss the upcoming internship program", sender: "me", time: "10:02 AM" }
  ]);
  const [input, setInput] = useState("");
  const flatListRef = useRef<FlatList>(null);

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMsg = { 
      id: Date.now(), 
      text: input, 
      sender: "me", 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    };
    setMessages(prev => [...prev, newMsg]);
    setInput("");
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        text: "Sure, let me check the schedule and get back to you.", 
        sender: "them", 
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      }]);
    }, 1500);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.screenContainer}>
      <View style={styles.chatHeader}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.primary} />
        </TouchableOpacity>
        <Image source={{ uri: contact.avatar }} style={styles.chatHeaderAvatar} />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.chatHeaderName}>{contact.name}</Text>
          <Text style={styles.chatHeaderStatus}>Online</Text>
        </View>
      </View>
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={{ padding: 16 }}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
        renderItem={({ item }) => (
          <View style={[styles.msgBubble, item.sender === "me" ? styles.msgMe : styles.msgThem]}>
            <Text style={item.sender === "me" ? styles.msgTextMe : styles.msgTextThem}>{item.text}</Text>
            <Text style={styles.msgTime}>{item.time}</Text>
          </View>
        )}
      />
      <View style={styles.inputArea}>
        <TextInput 
          style={styles.chatInput} 
          placeholder="Type a message..." 
          value={input} 
          onChangeText={setInput}
          onSubmitEditing={sendMessage}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Ionicons name="send" size={20} color={COLORS.white} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

// --- AI CHATBOT SCREEN ---
function AIChatbotScreen() {
  const navigation = useNavigation();
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I am your Industry CXbot. How can I help you with MoUs, internships, or projects?", sender: "bot" }
  ]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const flatListRef = useRef<FlatList>(null);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { id: Date.now(), text, sender: "user" }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      let botReply = "I can help with that. Please provide more details.";
      if (text.toLowerCase().includes("internship")) {
        botReply = "To create an internship, go to Internships → Post New Internship. You'll need Job Title, Skills, and Description.";
      } else if (text.toLowerCase().includes("mou")) {
        botReply = "For MoUs, go to MoUs → Create New MoU. You can specify university, department, type, duration, and terms.";
      } else if (text.toLowerCase().includes("project")) {
        botReply = "To add a project, go to Projects → Add New Project. Specify title, type, and description.";
      } else if (text.toLowerCase().includes("help")) {
        botReply = "I can help you with:\n• Creating MoUs\n• Posting internships\n• Managing projects\n• Profile updates\n• Message management";
      }
      setMessages(prev => [...prev, { id: Date.now() + 1, text: botReply, sender: "bot" }]);
      setTyping(false);
    }, 2000);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.screenContainer}>
      <Header title="CXbot Assistant" back={true} />
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={{ padding: 16 }}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
        renderItem={({ item }) => (
          <View style={[styles.aiBubble, item.sender === "user" ? styles.aiUser : styles.aiBot]}>
            {item.sender === 'bot' && (
              <View style={styles.aiIcon}>
                <Ionicons name="sparkles" size={14} color={COLORS.white} />
              </View>
            )}
            <Text style={item.sender === "user" ? styles.aiUserText : styles.aiBotText}>{item.text}</Text>
          </View>
        )}
        ListFooterComponent={typing ? (
          <View style={{ marginLeft: 20, marginTop: 10, flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ color: COLORS.textLight, marginRight: 5 }}>AI is typing</Text>
            <ActivityIndicator size="small" color={COLORS.primary} />
          </View>
        ) : null}
      />
      <View style={styles.inputArea}>
        <TextInput 
          style={styles.chatInput} 
          placeholder="Ask CXbot anything about MoUs, internships, projects..." 
          value={input} 
          onChangeText={setInput}
          onSubmitEditing={() => handleSend(input)}
        />
        <TouchableOpacity 
          style={[styles.sendBtn, { backgroundColor: COLORS.secondary }]} 
          onPress={() => handleSend(input)}
        >
          <Ionicons name="arrow-up" size={24} color={COLORS.white} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

// --- DRAWER ---
function CustomDrawer(props: any) {
  const { userProfile } = useContext(DashboardContext);
  const navigation = useNavigation<any>();
  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{ backgroundColor: COLORS.white, flex: 1 }}>
      <View style={styles.drawerHeader}>
        <Image source={{ uri: userProfile.logo }} style={styles.drawerAvatarLarge} />
        <View>
          <Text style={styles.drawerName}>{userProfile.name}</Text>
          <Text style={styles.drawerEmail}>Industry Partner</Text>
        </View>
      </View>
      <View style={{ flex: 1, paddingTop: 10 }}>
        <DrawerItemList {...props} 
          activeBackgroundColor={COLORS.accent} 
          activeTintColor={COLORS.primary} 
          inactiveTintColor={COLORS.textLight} 
          itemStyle={{ borderRadius: 8, marginHorizontal: 8 }} 
        />
      </View>
      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={() =>
          Alert.alert(
            "Logout",
            "Are you sure you want to logout?",
            [
              { text: "Cancel", style: "cancel" },
              { text: "Yes", onPress: () => console.log("Logout pressed") }
            ]
          )
        }
      >
        <Ionicons name="log-out-outline" size={24} color={COLORS.danger} />
        <Text style={styles.logoutText}>Sign Out</Text>
      </TouchableOpacity>
    </DrawerContentScrollView>
  );
}

// --- NAVIGATION ---
const Drawer = createDrawerNavigator();
const MainApp = () => (
  <DashboardProvider>
    <Drawer.Navigator 
      drawerContent={props => <CustomDrawer {...props} />} 
      screenOptions={{ 
        headerShown: false, 
        drawerActiveTintColor: COLORS.primary,
        drawerLabelStyle: { fontSize: 15, marginLeft: -3 } 
      }}
    >
      <Drawer.Screen 
        name="Dashboard" 
        component={HomeScreen} 
        options={{ 
          drawerIcon: ({ color }) => <Ionicons name="grid-outline" size={22} color={color} /> 
        }} 
      />
      <Drawer.Screen 
        name="InternshipsMain" 
        component={InternshipsMainScreen} 
        options={{ 
          title: 'Internships', 
          drawerIcon: ({ color }) => <Ionicons name="briefcase-outline" size={22} color={color} /> 
        }} 
      />
      <Drawer.Screen 
        name="ManageProjects" 
        component={ManageProjects} 
        options={{ 
          title: 'Projects', 
          drawerIcon: ({ color }) => <Ionicons name="flask-outline" size={22} color={color} /> 
        }} 
      />
      <Drawer.Screen 
        name="MoUs" 
        component={MoUScreen} 
        options={{ 
          title: 'MoUs', 
          drawerIcon: ({ color }) => <Ionicons name="document-text-outline" size={22} color={color} /> 
        }} 
      />
      <Drawer.Screen 
        name="MessagesMain" 
        component={MessagesScreen} 
        options={{ 
          title: 'Messages', 
          drawerIcon: ({ color }) => <Ionicons name="chatbubbles-outline" size={22} color={color} /> 
        }} 
      />
      <Drawer.Screen 
        name="Profile" 
        component={ProfileScreen} 
        options={{ 
          drawerIcon: ({ color }) => <Ionicons name="person-outline" size={22} color={color} /> 
        }} 
      />
      <Drawer.Screen 
        name="AIChatbot" 
        component={AIChatbotScreen} 
        options={{ 
          title: 'CXbot Assistant', 
          drawerIcon: ({ color }) => <Ionicons name="sparkles-outline" size={22} color={color} /> 
        }} 
      />
      
      {/* Hidden Screens */}
      <Drawer.Screen name="CreateMoU" component={CreateMoUScreen} options={{ drawerItemStyle: { display: 'none' } }} />
      <Drawer.Screen name="MoUDetail" component={MoUDetailScreen} options={{ drawerItemStyle: { display: 'none' } }} />
      <Drawer.Screen name="PostNewInternship" component={PostNewInternshipScreen} options={{ drawerItemStyle: { display: 'none' } }} />
      <Drawer.Screen name="PostNewProject" component={PostNewProjectScreen} options={{ drawerItemStyle: { display: 'none' } }} />
      <Drawer.Screen name="ChatScreen" component={ChatScreen} options={{ drawerItemStyle: { display: 'none' } }} />
    </Drawer.Navigator>
  </DashboardProvider>
  
);

export default function App() { 
  return <MainApp />; 
}

// --- STYLES ---
const styles = StyleSheet.create({
  screenContainer: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { padding: 20, paddingBottom: 50 },
  header: { 
    backgroundColor: COLORS.white, 
    paddingTop: Platform.OS === 'ios' ? 50 : 40, 
    paddingBottom: 16, 
    paddingHorizontal: 20, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    elevation: 2 
  },
  headerTitle: { fontSize: 18, fontWeight: '700', color: COLORS.primary },
  greetingText: { fontSize: 12, color: COLORS.textLight },
  headerAvatar: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border },
  headerBtn: { padding: 4 },
  aiFab: { 
    width: 42, 
    height: 42, 
    borderRadius: 21, 
    backgroundColor: COLORS.primary, 
    justifyContent: 'center', 
    alignItems: 'center', 
    elevation: 5 
  },
loadingContainer: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: COLORS.background,
  padding: 20,
},
  // Dashboard
  statsContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  statCard: { 
    flex: 1, 
    backgroundColor: COLORS.white, 
    padding: 16, 
    borderRadius: 12, 
    marginHorizontal: 5, 
    alignItems: 'center', 
    elevation: 2 
  },
  statNumber: { fontSize: 24, fontWeight: '800', color: COLORS.primary },
  statLabel: { fontSize: 12, color: COLORS.textLight, marginTop: 4 },
  
  mouOverview: { marginBottom: 24 },
  mouStatusGrid: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  mouStatusCard: { 
    flex: 1, 
    padding: 16, 
    borderRadius: 12, 
    alignItems: 'center',
    elevation: 2
  },
  mouStatusNumber: { fontSize: 22, fontWeight: '800' },
  mouStatusLabel: { fontSize: 12, fontWeight: '600', marginTop: 4 },

  sectionHeader: { 
    fontSize: 18, 
    fontWeight: '700', 
    color: COLORS.primary, 
    marginBottom: 16, 
    marginTop: 8 
  },
  sectionHeaderRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 16 
  },
  seeAllText: { 
    color: COLORS.primary, 
    fontSize: 14, 
    fontWeight: '600' 
  },

  actionGrid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    gap: 12, 
    marginBottom: 24 
  },
  actionCard: { 
    flex: 1, 
    minWidth: '22%', 
    backgroundColor: COLORS.white, 
    borderRadius: 16, 
    padding: 16, 
    alignItems: 'center', 
    elevation: 2, 
    marginBottom: 10 
  },
  actionIcon: { 
    width: 50, 
    height: 50, 
    borderRadius: 25, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 12 
  },
  actionTitle: { 
    fontSize: 13, 
    fontWeight: '600', 
    color: COLORS.text, 
    textAlign: 'center' 
  },

  recentSection: { marginTop: 8 },
  recentMouCard: { 
    backgroundColor: COLORS.white, 
    borderRadius: 16, 
    padding: 16, 
    marginBottom: 12, 
    elevation: 2 
  },
  recentMouHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 12 
  },
  recentMouLogos: { flexDirection: 'row', alignItems: 'center' },
  recentMouLogo: { width: 30, height: 30, borderRadius: 6 },
  recentMouX: { marginHorizontal: 8, color: COLORS.textLight, fontSize: 16 },
  recentMouStatus: { 
    paddingHorizontal: 10, 
    paddingVertical: 4, 
    borderRadius: 20 
  },
  recentMouStatusText: { 
    fontSize: 10, 
    fontWeight: '700', 
    textTransform: 'uppercase' 
  },
  recentMouTitle: { 
    fontSize: 14, 
    fontWeight: '600', 
    color: COLORS.text, 
    marginBottom: 4 
  },
  recentMouUni: { 
    fontSize: 12, 
    color: COLORS.textLight, 
    marginBottom: 8 
  },
  recentMouFooter: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    borderTopWidth: 1, 
    borderColor: COLORS.border, 
    paddingTop: 12 
  },
  recentMouDate: { 
    fontSize: 11, 
    color: COLORS.textLight 
  },

  // MoU Screen
  tabContainer: { 
    flexDirection: 'row', 
    backgroundColor: COLORS.white, 
    marginHorizontal: 16, 
    marginTop: 16, 
    borderRadius: 12, 
    padding: 4, 
    elevation: 2 
  },
  tab: { 
    flex: 1, 
    paddingVertical: 10, 
    alignItems: 'center', 
    borderRadius: 8 
  },
  activeTab: { backgroundColor: COLORS.primary },
  tabText: { fontSize: 12, fontWeight: '600', color: COLORS.textLight },
  activeTabText: { color: COLORS.white },

  createButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    backgroundColor: COLORS.primary, 
    padding: 14, 
    borderRadius: 12, 
    marginBottom: 16 
  },
  createButtonText: { 
    color: '#fff', 
    fontWeight: 'bold', 
    marginLeft: 8, 
    fontSize: 16 
  },

  mouCard: { 
    backgroundColor: COLORS.white, 
    borderRadius: 16, 
    padding: 16, 
    marginBottom: 12, 
    elevation: 2 
  },
  mouCardHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 12 
  },
  mouLogoRow: { flexDirection: 'row', alignItems: 'center' },
  mouSmallLogo: { width: 32, height: 32, borderRadius: 6 },
  mouVersus: { marginHorizontal: 8, color: COLORS.textLight, fontSize: 16 },
  statusBadge: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 8, 
    paddingVertical: 4, 
    borderRadius: 12 
  },
  statusDot: { width: 6, height: 6, borderRadius: 3, marginRight: 4 },
  statusText: { 
    fontSize: 10, 
    fontWeight: '700', 
    textTransform: 'uppercase' 
  },
  mouCardNumber: { 
    fontSize: 11, 
    color: COLORS.primary, 
    fontWeight: '600', 
    marginBottom: 4 
  },
  mouCardTitle: { 
    fontSize: 15, 
    fontWeight: '700', 
    color: COLORS.text, 
    marginBottom: 8 
  },
  mouCardInfo: { marginBottom: 12 },
  mouCardInfoItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 4 
  },
  mouCardInfoText: { 
    fontSize: 12, 
    color: COLORS.textLight, 
    marginLeft: 6 
  },
  mouCardFooter: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    borderTopWidth: 1, 
    borderColor: COLORS.border, 
    paddingTop: 12 
  },
  mouCardDates: { flex: 1 },
  mouCardDateLabel: { 
    fontSize: 11, 
    color: COLORS.textLight, 
    marginBottom: 2 
  },
  viewDetailsBtn: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  viewDetailsText: { 
    fontSize: 12, 
    fontWeight: '600', 
    color: COLORS.primary, 
    marginRight: 4 
  },

  emptyState: { 
    alignItems: 'center', 
    paddingVertical: 60 
  },
  emptyStateText: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: COLORS.textLight, 
    marginTop: 12 
  },
  emptyStateSubtext: { 
    fontSize: 14, 
    color: COLORS.textLight, 
    textAlign: 'center', 
    marginTop: 8, 
    paddingHorizontal: 40 
  },

  // MoU Detail Screen
  mouDetailHeader: { 
    backgroundColor: COLORS.white, 
    padding: 24, 
    alignItems: 'center', 
    borderBottomWidth: 1, 
    borderColor: COLORS.border 
  },
  mouDetailLogoRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 16 
  },
  mouDetailLogo: { width: 60, height: 60, borderRadius: 8 },
  mouDetailNumber: { 
    fontSize: 12, 
    color: COLORS.primary, 
    fontWeight: '600', 
    marginBottom: 8 
  },
  mouDetailTitle: { 
    fontSize: 18, 
    fontWeight: '700', 
    color: COLORS.text, 
    textAlign: 'center', 
    marginBottom: 16 
  },
  mouDetailInfoRow: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    gap: 20 
  },
  mouDetailInfo: { flexDirection: 'row', alignItems: 'center' },
  mouDetailInfoText: { 
    fontSize: 12, 
    color: COLORS.textLight, 
    marginLeft: 4 
  },

  detailSection: { 
    backgroundColor: COLORS.white, 
    marginTop: 8, 
    padding: 20 
  },
  sectionTitle: { 
    fontSize: 16, 
    fontWeight: '700', 
    color: COLORS.primary, 
    marginBottom: 16 
  },
  detailGrid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    marginHorizontal: -8 
  },
  detailItem: { width: '50%', paddingHorizontal: 8, marginBottom: 16 },
  detailLabel: { 
    fontSize: 12, 
    color: COLORS.textLight, 
    marginBottom: 4 
  },
  detailValue: { 
    fontSize: 14, 
    fontWeight: '600', 
    color: COLORS.text 
  },
  descriptionText: { 
    fontSize: 14, 
    color: COLORS.text, 
    lineHeight: 22 
  },
  listItem: { 
    flexDirection: 'row', 
    alignItems: 'flex-start', 
    marginBottom: 12 
  },
  listText: { 
    fontSize: 14, 
    color: COLORS.text, 
    marginLeft: 8, 
    flex: 1, 
    lineHeight: 20 
  },

  signatureContainer: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginTop: 16 
  },
  signatureBox: { 
    flex: 1, 
    alignItems: 'center', 
    padding: 16, 
    backgroundColor: COLORS.accent, 
    borderRadius: 12, 
    marginHorizontal: 4 
  },
  signatureLabel: { 
    fontSize: 12, 
    color: COLORS.textLight, 
    marginBottom: 4 
  },
  signatureName: { 
    fontSize: 14, 
    fontWeight: '600', 
    color: COLORS.text, 
    marginBottom: 2, 
    textAlign: 'center' 
  },
  signatureRole: { 
    fontSize: 12, 
    color: COLORS.textLight, 
    marginBottom: 16, 
    textAlign: 'center' 
  },
  signatureImage: { 
    width: 120, 
    height: 60, 
    resizeMode: 'contain', 
    marginBottom: 16 
  },
  pendingSignature: { 
    width: 120, 
    height: 60, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: COLORS.white, 
    borderRadius: 8, 
    marginBottom: 16 
  },
  pendingText: { 
    fontSize: 11, 
    color: COLORS.textLight, 
    fontStyle: 'italic' 
  },
  signatureDate: { 
    paddingTop: 8, 
    borderTopWidth: 1, 
    borderColor: COLORS.border, 
    width: '100%', 
    alignItems: 'center' 
  },
  signatureDateText: { 
    fontSize: 11, 
    color: COLORS.textLight 
  },

  contactInfo: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 12 
  },
  contactText: { 
    fontSize: 14, 
    color: COLORS.text, 
    marginLeft: 8 
  },

  actionButtons: { 
    flexDirection: 'row', 
    padding: 20, 
    gap: 12 
  },
  actionBtn: { 
    flex: 1, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: 16, 
    borderRadius: 12 
  },
  actionBtnText: { 
    color: COLORS.white, 
    fontWeight: '600', 
    marginLeft: 8 
  },
  reviewNotice: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: 16, 
    backgroundColor: '#FEF3C7', 
    margin: 20, 
    borderRadius: 12 
  },
  reviewText: { 
    fontSize: 14, 
    color: COLORS.warning, 
    marginLeft: 8, 
    fontWeight: '600' 
  },

  // Create MoU Screen
  partnerLogos: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 24 
  },
  logoContainer: { alignItems: 'center' },
  partnerLogo: { width: 80, height: 80, borderRadius: 8, marginBottom: 8 },
  partnerLabel: { fontSize: 12, color: COLORS.textLight },

  universityPicker: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    gap: 8, 
    marginBottom: 16 
  },
  universityOption: { 
    paddingHorizontal: 16, 
    paddingVertical: 10, 
    borderRadius: 20, 
    borderWidth: 1, 
    borderColor: COLORS.border, 
    backgroundColor: COLORS.white 
  },
  universityOptionActive: { 
    backgroundColor: COLORS.primary, 
    borderColor: COLORS.primary 
  },
  universityOptionText: { fontSize: 12, color: COLORS.text },
  universityOptionTextActive: { 
    color: COLORS.white, 
    fontWeight: '600' 
  },

  typeGrid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    gap: 8, 
    marginBottom: 16 
  },
  typeOption: { 
    paddingHorizontal: 16, 
    paddingVertical: 10, 
    borderRadius: 20, 
    borderWidth: 1, 
    borderColor: COLORS.border, 
    backgroundColor: COLORS.white 
  },
  typeOptionActive: { 
    backgroundColor: COLORS.primary, 
    borderColor: COLORS.primary 
  },
  typeOptionText: { fontSize: 12, color: COLORS.text },
  typeOptionTextActive: { 
    color: COLORS.white, 
    fontWeight: '600' 
  },

  durationGrid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    gap: 8, 
    marginBottom: 16 
  },
  durationOption: { 
    paddingHorizontal: 16, 
    paddingVertical: 10, 
    borderRadius: 20, 
    borderWidth: 1, 
    borderColor: COLORS.border, 
    backgroundColor: COLORS.white 
  },
  durationOptionActive: { 
    backgroundColor: COLORS.primary, 
    borderColor: COLORS.primary 
  },
  durationOptionText: { fontSize: 12, color: COLORS.text },
  durationOptionTextActive: { 
    color: COLORS.white, 
    fontWeight: '600' 
  },

  formHint: { 
    fontSize: 11, 
    color: COLORS.textLight, 
    textAlign: 'center', 
    marginTop: 16, 
    fontStyle: 'italic' 
  },

  // Forms
  formContainer: { padding: 20 },
  formLabel: { 
    fontSize: 14, 
    fontWeight: '600', 
    color: COLORS.primary, 
    marginBottom: 8, 
    marginTop: 16 
  },
  input: { 
    backgroundColor: COLORS.white, 
    borderWidth: 1, 
    borderColor: COLORS.border, 
    borderRadius: 12, 
    padding: 14, 
    fontSize: 15, 
    color: COLORS.text 
  },
  textArea: { 
    textAlignVertical: 'top', 
    height: 100, 
    minHeight: 100 
  },
  primaryButton: { 
    backgroundColor: COLORS.primary, 
    padding: 16, 
    borderRadius: 12, 
    alignItems: 'center', 
    marginTop: 32 
  },
  primaryButtonText: { 
    color: COLORS.white, 
    fontSize: 16, 
    fontWeight: '600' 
  },

  // Image Upload
  bannerUpload: { 
    width: '100%', 
    height: 180, 
    backgroundColor: '#E5E7EB', 
    borderRadius: 16, 
    marginBottom: 20, 
    overflow: 'hidden', 
    borderWidth: 1, 
    borderColor: '#D1D5DB', 
    borderStyle: 'dashed', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  uploadPlaceholder: { alignItems: 'center' },
  uploadText: { 
    marginTop: 8, 
    color: COLORS.textLight, 
    fontWeight: '500' 
  },
  uploadedBanner: { width: '100%', height: '100%' },

  // Cards
  jobCard: { 
    backgroundColor: COLORS.white, 
    borderRadius: 16, 
    marginBottom: 16, 
    overflow: 'hidden', 
    elevation: 2 
  },
  jobCardImage: { width: '100%', height: 120 },
  jobCardContent: { padding: 16 },
  jobCardTitle: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: COLORS.text 
  },
  jobCardCompany: { 
    fontSize: 13, 
    color: COLORS.textLight, 
    marginBottom: 8 
  },
  activeTag: { 
    backgroundColor: '#DEF7EC', 
    paddingHorizontal: 8, 
    paddingVertical: 4, 
    borderRadius: 6 
  },
  activeTagText: { 
    color: COLORS.success, 
    fontSize: 10, 
    fontWeight: '700', 
    textTransform: 'uppercase' 
  },
  jobFooter: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    borderTopWidth: 1, 
    borderColor: '#F3F4F6', 
    paddingTop: 12, 
    marginTop: 12 
  },
  jobDate: { fontSize: 12, color: '#9CA3AF' },
  jobApps: { 
    fontSize: 12, 
    fontWeight: '600', 
    color: COLORS.primary 
  },

  // Profile Specific
  profileHeaderCard: { 
    backgroundColor: COLORS.white, 
    padding: 20, 
    alignItems: 'center', 
    borderBottomWidth: 1, 
    borderColor: COLORS.border, 
    marginBottom: 10 
  },
  imageWrapper: { position: 'relative', marginBottom: 15 },
  profileBigImage: { 
    width: 100, 
    height: 100, 
    borderRadius: 50, 
    borderWidth: 3, 
    borderColor: COLORS.accent 
  },
  cameraBtn: { 
    position: 'absolute', 
    bottom: 0, 
    right: 0, 
    backgroundColor: COLORS.primary, 
    width: 32, 
    height: 32, 
    borderRadius: 16, 
    justifyContent: 'center', 
    alignItems: 'center', 
    borderWidth: 2, 
    borderColor: '#fff' 
  },
  profileName: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: COLORS.primary 
  },

  // Messages & Chat
  chatListItem: { 
    flexDirection: 'row', 
    padding: 16, 
    backgroundColor: COLORS.white, 
    borderBottomWidth: 1, 
    borderColor: '#f0f0f0' 
  },
  chatAvatar: { 
    width: 50, 
    height: 50, 
    borderRadius: 25, 
    marginRight: 15 
  },
  chatContent: { flex: 1, justifyContent: 'center' },
  chatRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center' 
  },
  chatName: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: COLORS.primary 
  },
  chatTime: { fontSize: 12, color: COLORS.textLight },
  chatSubtitle: { 
    fontSize: 12, 
    color: COLORS.secondary, 
    marginBottom: 2 
  },
  chatMsg: { 
    fontSize: 14, 
    color: COLORS.textLight, 
    flex: 1 
  },
  unreadBadge: { 
    backgroundColor: COLORS.primary, 
    width: 20, 
    height: 20, 
    borderRadius: 10, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginLeft: 8 
  },
  unreadText: { 
    color: 'white', 
    fontSize: 10, 
    fontWeight: 'bold' 
  },
  chatHeader: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 16, 
    paddingTop: 40, 
    backgroundColor: COLORS.white, 
    elevation: 2 
  },
  chatHeaderAvatar: { 
    width: 40, 
    height: 40, 
    borderRadius: 20, 
    marginHorizontal: 12 
  },
  chatHeaderName: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: COLORS.primary 
  },
  chatHeaderStatus: { 
    fontSize: 12, 
    color: COLORS.success 
  },
  msgBubble: { 
    padding: 12, 
    borderRadius: 16, 
    maxWidth: '80%', 
    marginBottom: 10 
  },
  msgMe: { 
    alignSelf: 'flex-end', 
    backgroundColor: COLORS.primary, 
    borderBottomRightRadius: 2 
  },
  msgThem: { 
    alignSelf: 'flex-start', 
    backgroundColor: '#e5e5e5', 
    borderBottomLeftRadius: 2 
  },
  msgTextMe: { color: 'white' },
  msgTextThem: { color: COLORS.text },
  msgTime: { 
    fontSize: 10, 
    marginTop: 4, 
    alignSelf: 'flex-end', 
    color: COLORS.textLight 
  },
  inputArea: { 
    flexDirection: 'row', 
    padding: 10, 
    backgroundColor: COLORS.white, 
    borderTopWidth: 1, 
    borderColor: '#eee', 
    alignItems: 'center' 
  },
  chatInput: { 
    flex: 1, 
    backgroundColor: '#f0f0f0', 
    borderRadius: 20, 
    paddingHorizontal: 15, 
    paddingVertical: 10, 
    marginRight: 10 
  },
  sendBtn: { 
    width: 44, 
    height: 44, 
    borderRadius: 22, 
    backgroundColor: COLORS.primary, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  aiBubble: { 
    padding: 14, 
    borderRadius: 16, 
    maxWidth: '85%', 
    marginBottom: 12 
  },
  aiBot: { 
    alignSelf: 'flex-start', 
    backgroundColor: COLORS.botBubble, 
    borderTopLeftRadius: 2 
  },
  aiUser: { 
    alignSelf: 'flex-end', 
    backgroundColor: COLORS.userBubble, 
    borderTopRightRadius: 2 
  },
  aiIcon: { 
    marginBottom: 6, 
    backgroundColor: COLORS.primary, 
    width: 24, 
    height: 24, 
    borderRadius: 12, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  aiBotText: { color: COLORS.text, lineHeight: 20 },
  aiUserText: { color: COLORS.white, lineHeight: 20 },

  // Drawer
  drawerHeader: { 
    padding: 24, 
    paddingTop: 60, 
    paddingBottom: 24, 
    backgroundColor: '#193648ff', 
    alignItems: 'center', 
    flexDirection: 'row', 
    borderRadius: 15, 
    borderBottomWidth: 1, 
    borderBottomColor: COLORS.border 
  },
  drawerAvatarLarge: { 
    width: 80, 
    height: 80, 
    borderRadius: 50, 
    borderWidth: 1, 
    borderColor: COLORS.border, 
    marginRight: 16 
  },
  drawerName: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: COLORS.white 
  },
  drawerEmail: { 
    fontSize: 12, 
    color: COLORS.textLight 
  },
  logoutBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 20, 
    borderTopWidth: 1, 
    borderTopColor: COLORS.border 
  },
  logoutText: { 
    color: COLORS.danger, 
    fontWeight: '600', 
    marginLeft: 12 
  },
});