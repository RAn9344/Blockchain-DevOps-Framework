// Solidity smart contract placeholder
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract CertificateVerification {

    struct Certificate {
        string studentName;
        string course;
        string certHash;
        bool isIssued;
    }

    address public admin;

    mapping(string => Certificate) public certificates;

    constructor() {
        admin = msg.sender;
    }

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can upload");
        _;
    }

    function issueCertificate(
        string memory _certId,
        string memory _studentName,
        string memory _course,
        string memory _certHash
    ) public onlyAdmin {

        certificates[_certId] = Certificate(
            _studentName,
            _course,
            _certHash,
            true
        );
    }

    function verifyCertificate(
        string memory _certId,
        string memory _hash
    ) public view returns (bool) {
        return (
            certificates[_certId].isIssued &&
            keccak256(bytes(certificates[_certId].certHash)) ==
            keccak256(bytes(_hash))
        );
    }
}
