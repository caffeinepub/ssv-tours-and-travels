import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";

actor {
  type Inquiry = {
    fullName : Text;
    phoneNumber : Text;
    emailAddress : Text;
    destination : Text;
    numberOfTravelers : Nat;
    preferredMonth : Text;
    message : Text;
  };

  let inquiries = Map.empty<Text, Inquiry>();

  public shared ({ caller }) func submitInquiry(fullName : Text, emailAddress : Text, phoneNumber : Text, destination : Text, numberOfTravelers : Nat, preferredMonth : Text, message : Text) : async () {
    let id = emailAddress.concat(phoneNumber);
    if (inquiries.containsKey(id)) {
      Runtime.trap("Inquiry already exists with this identifier");
    };
    let inquiry : Inquiry = {
      fullName;
      phoneNumber;
      emailAddress;
      destination;
      numberOfTravelers;
      preferredMonth;
      message;
    };
    inquiries.add(id, inquiry);
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    inquiries.values().toArray();
  };
};
